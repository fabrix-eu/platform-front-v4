import type { UseCase } from "../types";

export const v2: UseCase = {
  id: "v2",
  role: "view",
  code: "V2",
  title: "Work with the data behind the map",
  lede: "Use the Data page, request a dataset and read each figure against the number of organisations behind it.",
  persona: [
    { label: "Role", value: "Viewer", detail: "With access to the Data page" },
    { label: "Goal", value: "Reliable data on local firms", detail: "With a clear sample" },
    { label: "Main screens", value: "Data page", detail: "Directory" },
  ],
  challenge: "Official figures give totals by region, not where firms are or what they do. You need to know what platform data covers before you use it.",
  solution: "The Data page shows business registers and the FABRIX network on one map, explains each source and lets you request a dataset.",
  steps: [
    {
      title: "Open the Data page",
      where: "Resources → User manual → Data",
      summary: "The Data page has no entry in the sidebar. Reach it from the user manual.",
      how: [
        "Open [[Resources → User manual]] and follow the link to the Data page, or add /data to the platform address.",
        "Read the introduction.",
      ],
      note: "Organisation accounts see the presentation; the interactive map is for facilitators, researchers and administrators.",
    },
    {
      title: "Check what each source covers",
      where: "Data page → Sources",
      summary: "Note the unit, years and size of each source before using it.",
      how: [
        "Read the description of each register.",
        "Note what it counts: companies, establishments or platform profiles.",
        "Note the years it covers.",
      ],
      note: "The sources count different things. Don’t add them up or compare them as if they were the same.",
    },
    {
      title: "Explore the map",
      where: "Data page → Map",
      summary: "Show a register and the FABRIX network together and see where they agree.",
      how: [
        "Turn on a register layer.",
        "Add the FABRIX network.",
        "Zoom in and note where they differ.",
      ],
      note: "Where FABRIX and the register disagree is a finding in itself, not an error.",
    },
    {
      title: "Request a dataset",
      where: "Data page → Request",
      summary: "Ask the FABRIX team for the data you need.",
      how: [
        "Use the request option on the Data page.",
        "Explain your purpose, the area and how you will store the data.",
        "Wait for the team’s reply.",
      ],
      note: "Platform data is shared aggregated and anonymised: no individual figures and no list of who works with whom.",
    },
    {
      title: "Read each figure against its sample",
      where: "Directory → Status",
      summary: "Before using a figure, check how many organisations are behind it.",
      how: [
        "Check how many profiles are managed and how many still Claimable.",
        "Count how many are in your area.",
        "State that number next to every figure.",
      ],
      note: "The Data page and the Directory may use “on FABRIX” for different totals. Say which you mean.",
    },
  ],
  chainTitle: "From records to a careful conclusion",
  chain: [
    { icon: "database", tone: "d1", name: "Business register", does: "Counts registered firms", detail: "Complete for registered firms, but says little about what they do." },
    { icon: "map", tone: "d2", name: "FABRIX network", does: "Counts its users", detail: "Detailed on what members do; covers only them." },
    { icon: "eye", tone: "d3", name: "Viewer", does: "Compares the two", detail: "Reads both with their samples in mind." },
    { icon: "check", tone: "d4", name: "Conclusion", does: "Holds up", detail: "Claims only what the sample allows." },
  ],
  gains: [
    { icon: "map", tone: "d1", title: "Firms on a map", detail: "Registers and network side by side." },
    { icon: "database", tone: "d2", title: "Data on request", detail: "A dataset for your question." },
    { icon: "badge", tone: "d4", title: "Honest figures", detail: "Every number comes with its sample." },
  ],
};
