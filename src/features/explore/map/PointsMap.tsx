import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { GeoJSONSource, LngLatBounds, Map as MapLibreMap, Marker, NavigationControl } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { ResolvedLocation } from "@/features/explore/location";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/utils";
import { circlePolygon, nearestCoords, token } from "./mapTokens";
import { PointPopup } from "./PointPopup";

// Carto Positron: a quiet grey basemap, free and keyless, so the markers are the only
// thing with weight on the page.
const STYLE = "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json";
const AREA = "filter-area";
// No clustering: every point keeps its own marker. Only what is in view is drawn, and
// never more than this — enough to stay readable, and to stay smooth.
const MAX_MARKERS = 160;
// Without a radius, "around here" is the focus and this many of its closest points.
const FOCUS_POINTS = 25;

export interface MapPoint {
  id: string;
  lon: number;
  lat: number;
  /** The dot of the pill: what kind of thing this is. */
  color: string;
  label: string;
}

interface PointsMapProps {
  points: MapPoint[];
  /** Drawn as a circle, and framed, when the "within N km" filter is on. */
  location: ResolvedLocation;
  /** Where to look from when no radius is drawn: the map opens on what is closest to it. */
  focus?: { lon: number; lat: number } | null;
  selectedId?: string | null;
  /** Null when the card is dismissed. */
  onSelect: (id: string | null) => void;
  /** The covered-area circle. Defaults to the emphasis token, as the explore pages use it. */
  areaColor?: string;
  areaOpacity?: number;
  /** Top-left, over the map. */
  legend?: ReactNode;
  /** What the selected point's card says: shown in a popup above its pin. */
  children?: ReactNode;
  /** The map's height, when the default is not the right one. */
  className?: string;
  emptyTitle: string;
  emptyDescription: string;
}

function pill(point: MapPoint, onClick: () => void): HTMLElement {
  const el = document.createElement("button");
  el.type = "button";
  el.className = "fx-pin";
  el.setAttribute("aria-label", point.label);
  el.innerHTML = `<span class="fx-pin-dot"></span><span class="fx-pin-label"></span>`;
  el.style.setProperty("--fx-pin-color", point.color);
  (el.querySelector(".fx-pin-label") as HTMLElement).textContent = point.label;
  el.addEventListener("click", (event) => {
    event.stopPropagation();
    onClick();
  });
  return el;
}

/** The map the explore pages share: one pill per point, no clusters. */
export function PointsMap({ points, location, focus, selectedId, onSelect, legend, children, emptyTitle, emptyDescription, areaColor, areaOpacity = 0.06, className }: PointsMapProps) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<MapLibreMap | null>(null);
  const markers = useRef<Marker[]>([]);
  const [loaded, setLoaded] = useState<MapLibreMap | null>(null);
  const ready = loaded !== null;
  const ring = useMemo(() => areaColor ?? token("--color-fx-emphasis", "#6c4cf1"), [areaColor]);
  // Plain numbers, so that the effects below run when the place changes and not each
  // time a parent renders a new object: reframing would undo the visitor's own panning.
  const area = location.active && location.lon != null && location.lat != null;
  const { lon: areaLon, lat: areaLat, radius } = location;
  const focusLon = focus?.lon;
  const focusLat = focus?.lat;

  const drawMarkers = useCallback(
    (instance: MapLibreMap) => {
      const bounds = instance.getBounds();
      // The selected one first: its card must not outlive its pin when there are too many.
      const visible = points
        .filter((point) => bounds.contains([point.lon, point.lat]))
        .sort((a, b) => Number(b.id === selectedId) - Number(a.id === selectedId))
        .slice(0, MAX_MARKERS);

      for (const marker of markers.current) marker.remove();
      markers.current = visible.map((point) => {
        const el = pill(point, () => onSelect(point.id));
        if (point.id === selectedId) el.classList.add("fx-pin-selected");
        return new Marker({ element: el, anchor: "bottom" }).setLngLat([point.lon, point.lat]).addTo(instance);
      });
    },
    [points, selectedId, onSelect],
  );

  // The map itself, once.
  useEffect(() => {
    if (!container.current || map.current) return;
    const instance = new MapLibreMap({
      container: container.current,
      style: STYLE,
      center: [4.9, 52.1],
      zoom: 4,
      attributionControl: { compact: true },
    });
    map.current = instance;
    instance.addControl(new NavigationControl({ showCompass: false }), "top-right");
    instance.on("load", () => setLoaded(instance));
    // A basemap that fails (no WebGL, tiles refused) would otherwise fail in silence.
    instance.on("error", (event) => console.error("[map]", event.error?.message ?? event));
    if (import.meta.env.DEV) (window as unknown as { __fxMap?: MapLibreMap }).__fxMap = instance;

    return () => {
      for (const marker of markers.current) marker.remove();
      markers.current = [];
      instance.remove();
      map.current = null;
      setLoaded(null);
    };
  }, []);

  // Markers: on the data, and on every move — like a rental map, not a heat map.
  useEffect(() => {
    const instance = map.current;
    if (!instance || !ready) return;
    const redraw = () => drawMarkers(instance);
    redraw();
    instance.on("moveend", redraw);
    return () => {
      instance.off("moveend", redraw);
    };
  }, [ready, drawMarkers]);

  // The circle of the "within N km" filter.
  useEffect(() => {
    const instance = map.current;
    if (!instance || !ready) return;
    const data = area ? circlePolygon([areaLon!, areaLat!], radius) : circlePolygon([0, 0], 0);

    const source = instance.getSource(AREA) as GeoJSONSource | undefined;
    if (source) {
      source.setData(data);
      return;
    }
    instance.addSource(AREA, { type: "geojson", data });
    instance.addLayer({ id: "area-fill", type: "fill", source: AREA, paint: { "fill-color": ring, "fill-opacity": areaOpacity } });
    instance.addLayer({
      id: "area-line",
      type: "line",
      source: AREA,
      paint: { "line-color": ring, "line-opacity": 0.35, "line-width": 1.5, "line-dasharray": [2, 2] },
    });
  }, [ready, area, areaLon, areaLat, radius, ring, areaOpacity]);

  // Frame what is being shown: the filter's area; failing that what is closest to the
  // focus; failing that all the points.
  useEffect(() => {
    const instance = map.current;
    if (!instance || !ready) return;
    const framed: [number, number][] = area
      ? (circlePolygon([areaLon!, areaLat!], radius).features[0].geometry.coordinates[0] as [number, number][])
      : focusLon != null && focusLat != null
        ? [[focusLon, focusLat], ...nearestCoords(points, { lon: focusLon, lat: focusLat }, FOCUS_POINTS)]
        : points.map((point) => [point.lon, point.lat]);
    if (framed.length === 0) return;

    const bounds = framed.reduce((box, coord) => box.extend(coord), new LngLatBounds(framed[0], framed[0]));
    instance.fitBounds(bounds, { padding: 64, maxZoom: area ? 13 : 11, duration: 600 });
  }, [ready, points, area, areaLon, areaLat, radius, focusLon, focusLat]);

  const selected = points.find((point) => point.id === selectedId);
  const close = useCallback(() => onSelect(null), [onSelect]);

  return (
    <div className={cn("relative h-[70vh] min-h-[420px] overflow-hidden rounded-fx-lg border border-fx-line bg-fx-panel", className)}>
      <div ref={container} className="size-full" data-testid="points-map" data-ready={ready} />
      {points.length > 0 && legend}
      {loaded && selected && children && (
        <PointPopup key={selected.id} map={loaded} lon={selected.lon} lat={selected.lat} onClose={close}>
          {children}
        </PointPopup>
      )}
      {points.length === 0 && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-fx-paper/80 p-6">
          <EmptyState title={emptyTitle} description={emptyDescription} />
        </div>
      )}
    </div>
  );
}
