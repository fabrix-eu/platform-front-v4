import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Popup, type Map as MapLibreMap } from "maplibre-gl";

/** Clears the pin, which stands on the point (its height, and a little air). */
const ABOVE_PIN = 40;
/** The least room kept between the card and the edges of the map. */
const MARGIN = 16;

/** How far one side overflows: negative before the start, positive past the end. */
function overflow(start: number, end: number, min: number, max: number): number {
  if (start < min + MARGIN) return start - min - MARGIN;
  if (end > max - MARGIN) return end - max + MARGIN;
  return 0;
}

interface PointPopupProps {
  map: MapLibreMap;
  lon: number;
  lat: number;
  onClose: () => void;
  children: ReactNode;
}

/**
 * The card of the selected point, right above its pin, as on a rental map. It follows
 * the point when the map moves, and the map shifts just enough to show it whole.
 * A click elsewhere on the map, or Escape, closes it.
 */
export function PointPopup({ map, lon, lat, onClose, children }: PointPopupProps) {
  // MapLibre owns where the card is, React what is in it.
  const [host] = useState(() => document.createElement("div"));

  useEffect(() => {
    const popup = new Popup({
      anchor: "bottom",
      offset: ABOVE_PIN,
      className: "fx-map-popup",
      closeButton: false,
      closeOnClick: false,
      focusAfterOpen: false,
      maxWidth: "none",
    })
      .setLngLat([lon, lat])
      .setDOMContent(host)
      .addTo(map);

    const card = host.getBoundingClientRect();
    const frame = map.getContainer().getBoundingClientRect();
    const dx = overflow(card.left, card.right, frame.left, frame.right);
    // Vertically, what counts is the part of the map on screen: the page may be scrolled.
    const dy = overflow(card.top, card.bottom + ABOVE_PIN, Math.max(frame.top, 0), Math.min(frame.bottom, window.innerHeight));
    if (dx !== 0 || dy !== 0) map.panBy([dx, dy], { duration: 300 });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    map.on("click", onClose);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      map.off("click", onClose);
      document.removeEventListener("keydown", onKeyDown);
      popup.remove();
    };
  }, [map, lon, lat, host, onClose]);

  return createPortal(
    <div className="w-72 rounded-fx-lg border border-fx-line bg-fx-paper p-4 text-left shadow-lg shadow-fx-ink/20 sm:w-80">{children}</div>,
    host,
  );
}
