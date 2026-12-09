import type { UseCase } from "../types";

export const v1: UseCase = {
  id: "v1",
  role: "view",
  code: "V1",
  title: "Get to know a local ecosystem before acting",
  lede: "Explore the Directory, profiles, open Needs and events before designing a programme or support measure.",
  persona: [
    { label: "Role", value: "Viewer", detail: "Account without an organisation" },
    { label: "Goal", value: "A picture of the local ecosystem", detail: "Before designing support" },
    { label: "Main screens", value: "Directory, Marketplace", detail: "Events" },
  ],
  challenge: "Official statistics count companies by sector code. They say little about who does what, where, and what they need.",
  solution: "FABRIX lets you see which organisations are active, what they say they do and need, and who already brings them together.",
  steps: [
    {
      title: "Sign up without an organisation",
      where: "Sign up",
      summary: "A personal account lets you search the Directory. You don’t need to join an organisation.",
      how: [
        "Sign up with email and password.",
        "Skip creating or claiming an organisation.",
        "Open [[Directory]].",
      ],
      note: "Without an organisation you can read and search everything, but you can’t publish, connect or send messages.",
    },
    {
      title: "See who is active",
      where: "Directory → In the value chain",
      summary: "Filter the organisations by stage and area.",
      how: [
        "In [[Where]], choose the country and use the map.",
        "Tick the value-chain stages you are interested in.",
        "Switch to [[Map]].",
        "Compare [[On FABRIX]] with [[Claimable]].",
      ],
      note: "Without an organisation there is no home location, so set the area with the country and the map.",
    },
    {
      title: "Read the profiles",
      where: "Directory → Profile",
      summary: "See what organisations do, what they list and which networks they belong to.",
      how: [
        "Open a profile.",
        "Read [[About]], [[Listings]] and [[Connections]].",
        "Note the networks under [[In the networks of]].",
      ],
      note: "You only see what each organisation makes public. Figures such as turnover or staff are never shown.",
    },
    {
      title: "Read open Needs",
      where: "Marketplace → Wanted",
      summary: "See what organisations are asking for.",
      how: [
        "In [[Marketplace]], set [[Wanted]].",
        "Filter by [[Activity]].",
        "Note requests that come up more than once.",
      ],
      note: "A few Needs are a hint, not a survey. Use them as questions to ask.",
    },
    {
      title: "Find who brings people together",
      where: "Events → Past",
      summary: "See who organises events, and contact them before designing anything.",
      how: [
        "Open [[Events]] and set [[When]] to [[Past]].",
        "Note who organises.",
        "Use the contact details on their profile.",
      ],
      note: "As a Viewer you can’t use [[Message]]. Use the email or phone on the profile.",
    },
  ],
  chainTitle: "From the map to better-aimed support",
  chain: [
    { icon: "org", tone: "d1", name: "Organisations", does: "Describe themselves", detail: "Say what they do and need." },
    { icon: "people", tone: "d2", name: "Facilitators", does: "Know the people", detail: "Run events and know the members." },
    { icon: "eye", tone: "d3", name: "Viewer", does: "Reads before acting", detail: "Builds a picture, then talks to people." },
    { icon: "target", tone: "d4", name: "Support measure", does: "Better aimed", detail: "Based on what organisations say." },
  ],
  gains: [
    { icon: "eye", tone: "d1", title: "A view statistics miss", detail: "Who does what, in their own words." },
    { icon: "people", tone: "d2", title: "The right first contact", detail: "Find who already works with them." },
    { icon: "info", tone: "d4", title: "Better questions", detail: "Arrive at meetings knowing what to ask." },
  ],
};
