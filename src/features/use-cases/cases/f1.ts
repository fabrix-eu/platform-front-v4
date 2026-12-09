import type { UseCase } from "../types";

export const f1: UseCase = {
  id: "f1",
  role: "fac",
  code: "F1",
  title: "Map your network: what is in and what is out",
  lede: "Set the boundary of your community, see who is already on FABRIX, add the organisations that are missing and link them to your network.",
  persona: [
    { label: "Role", value: "Facilitator", detail: "Facilitator account" },
    { label: "Goal", value: "One shared map of your community", detail: "Instead of spreadsheets and chat groups" },
    { label: "Main screens", value: "Directory, Connections", detail: "Your facilitator network" },
  ],
  challenge: "Your community lives in spreadsheets and chat groups that only you update. Members can’t see each other, and you can’t see which parts of the chain are thin.",
  solution: "FABRIX lets you put your community on a shared map. Organisations not yet on the platform can be added and linked to your network.",
  steps: [
    {
      title: "Set the boundary of your community",
      where: "Your facilitator network",
      summary: "Decide who belongs: which area, which stages of the value chain, which kind of involvement.",
      how: [
        "Agree the criteria with your organisation or funder.",
        "Open the page of your facilitator network and add its description and area.",
      ],
      note: "The boundary decides what your own figures count. It doesn’t hide anyone from the Directory.",
    },
    {
      title: "See who is already on FABRIX",
      where: "Directory → Where · Status",
      summary: "Compare your list with the Directory and note who is On FABRIX, Claimable or missing.",
      how: [
        "In [[Directory]], set [[Where]] to cover your area.",
        "Tick the value-chain stages your community covers.",
        "Compare [[On FABRIX]] with [[Claimable]].",
        "Search the names you can’t see in [[Search organisations]].",
      ],
      note: "Try different spellings before deciding someone is missing. Duplicate profiles are hard to merge.",
    },
    {
      title: "Add the organisations that are missing",
      where: "Connections → Add it and invite them to claim it",
      summary: "Add the organisations not yet on FABRIX, with business information only.",
      how: [
        "Open [[Connections → Add a connection]].",
        "Type the name; if it isn’t listed, click [[Add it and invite them to claim it]].",
        "Fill in the name, address and what it does.",
      ],
      note: "Never add personal phone numbers or emails. If an organisation asks not to be listed, don’t add it.",
    },
    {
      title: "Link them to your network",
      where: "Connections → Membership",
      summary: "Record each member’s link to your network so their profile shows it.",
      how: [
        "Choose [[Membership]] as the type of relationship.",
        "Add the organisation to your facilitator network so it appears under [[In the networks of]].",
      ],
      note: "Members can see the Connection on their own profile and remove it with the ×.",
    },
    {
      title: "Read the map",
      where: "Directory → Map",
      summary: "Look for clusters, empty areas and stages with very few organisations.",
      how: [
        "Switch [[Directory]] to [[Map]].",
        "Filter one value-chain stage at a time.",
        "Note what is in, what is out and who still needs to claim.",
      ],
      note: "Markers close together can overlap. Zoom in or use [[List]].",
    },
  ],
  chainTitle: "How the map gets built",
  chain: [
    { icon: "user", tone: "d3", name: "Facilitator", does: "Seeds the map", detail: "Adds organisations and sets the boundary." },
    { icon: "org", tone: "d1", name: "Claimed member", does: "Manages its profile", detail: "Can answer messages and publish." },
    { icon: "pin", tone: "d2", name: "Claimable member", does: "Waits to claim", detail: "Appears on the map but can’t receive messages yet." },
    { icon: "map", tone: "d4", name: "Shared map", does: "Visible to all", detail: "Members can see each other and the network." },
  ],
  gains: [
    { icon: "pin", tone: "d1", title: "One shared map", detail: "Members can see each other, not just you." },
    { icon: "eye", tone: "d2", title: "A clear boundary", detail: "Know what is in, what is out and why." },
    { icon: "bars", tone: "d4", title: "Gaps in view", detail: "Thin stages show up at a glance." },
  ],
};
