import { Fragment } from "react";
import {
  ArrowLeftRight, Award, Bell, BookOpen, Building2, Calendar, ChartColumn, CircleCheck, Compass, Database, Eye,
  FilePlus2, Info, Leaf, Link2, Lock, Map, MapPin, MessageSquare, PenLine, RefreshCw, Search, Settings,
  ShoppingBag, Target, User, Users, type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { UseCaseIcon, UseCaseTone } from "./types";

const ICONS: Record<UseCaseIcon, LucideIcon> = {
  badge: Award, bars: ChartColumn, bell: Bell, book: BookOpen, calendar: Calendar, check: CircleCheck,
  compass: Compass, database: Database, edit: PenLine, eye: Eye, gear: Settings, info: Info, leaf: Leaf,
  link: Link2, lock: Lock, map: Map, message: MessageSquare, org: Building2, people: Users, pin: MapPin,
  post: FilePlus2, refresh: RefreshCw, search: Search, shop: ShoppingBag, swap: ArrowLeftRight, target: Target,
  user: User,
};

const TONES: Record<UseCaseTone, string> = {
  d1: "bg-fx-emphasis-soft text-fx-emphasis",
  d2: "bg-fx-amber-soft text-fx-amber",
  d3: "bg-fx-emphasis text-fx-emphasis-ink",
  d4: "bg-fx-slate-soft text-fx-ink2",
};

/** The round badge of a chain link or a gain. */
export function ToneIcon({ icon, tone, className }: { icon: UseCaseIcon; tone: UseCaseTone; className?: string }) {
  const Icon = ICONS[icon];
  return (
    <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-full", TONES[tone], className)}>
      <Icon aria-hidden className="size-5" />
    </span>
  );
}

/** A use case's text, with the `[[labels]]` of the interface set in bold, as the manual does. */
export function Rich({ text }: { text: string }) {
  return text.split(/\[\[(.+?)\]\]/).map((part, i) =>
    i % 2 ? <strong key={i} className="font-bold text-fx-ink">{part}</strong> : <Fragment key={i}>{part}</Fragment>,
  );
}

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight"];

export const inWords = (n: number) => WORDS[n] ?? String(n);
