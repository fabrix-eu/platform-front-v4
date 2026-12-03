import type { DataSource } from "./api";

export const SOURCES: Record<DataSource, { title: string; body: string; duration: string }> = {
  companies: {
    title: "Company registers and websites",
    body: "The French company register, published accounts, court notices and classified sites, and the organisations' own websites. Fills what is blank on profiles nobody has claimed; nothing typed is replaced.",
    duration: "About an hour or more for 460 organisations",
  },
  directory: {
    title: "UIT directory (textile.fr)",
    body: "The members of the Union des Industries Textiles and their classification. New members are created as unclaimed organisations; those who left stay on FABRIX.",
    duration: "About 20 minutes",
  },
};

export const when = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
