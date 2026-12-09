import type { UseCase } from "../types";

export const f5: UseCase = {
  id: "f5",
  role: "fac",
  code: "F5",
  title: "Show the value of your work",
  lede: "Use what the platform already records when reporting to a funder or authority: organisations mapped and claimed, Connections, events and attendees, listings in your area and the Data page.",
  persona: [
    { label: "Role", value: "Facilitator", detail: "Facilitator account" },
    { label: "Goal", value: "Evidence for your reports", detail: "Without rebuilding it by hand" },
    { label: "Main screens", value: "Directory, Events, Marketplace", detail: "Data page" },
  ],
  challenge: "Your funder asks what your network has achieved. You rebuild the answer by hand from spreadsheets, attendance sheets and emails.",
  solution: "Much of what you need is already on FABRIX. Read the figures on one date and say where each one comes from.",
  steps: [
    {
      title: "Count organisations mapped and claimed",
      where: "Directory → Status",
      summary: "Note how many organisations in your area are on the map, and how many manage their own profile.",
      how: [
        "In [[Directory]], set [[Where]] to cover your area.",
        "Read the counts for [[On FABRIX]] and [[Claimable]].",
        "Write the date next to each figure.",
      ],
      note: "Compare with your previous report, not with “the whole area”: there is no reliable total to measure against.",
    },
    {
      title: "Count Connections",
      where: "Connections",
      summary: "Count Membership links and the Connections members have added.",
      how: [
        "Open [[Connections]] and count rows by type.",
        "Check members’ public [[Connections]].",
      ],
      note: "Only report Connections that are public, and never name who works with whom without consent.",
    },
    {
      title: "List events and attendees",
      where: "Events → Past",
      summary: "List your events and how many organisations answered Going.",
      how: [
        "Open [[Events]] and set [[When]] to [[Past]].",
        "Open each event and count the attendee list.",
      ],
      note: "This counts answers on FABRIX, not people at the door. Say which one you report.",
    },
    {
      title: "Note Marketplace activity",
      where: "Marketplace → Location",
      summary: "Count open Offers and Needs in your area.",
      how: [
        "In [[Marketplace]], keep [[Location]] near.",
        "Note the totals for [[Offered]] and [[Wanted]].",
        "Note which activities appear most.",
      ],
      note: "Count listings, not deals. FABRIX doesn’t record whether a listing led to a sale.",
    },
    {
      title: "Add the Data page map",
      where: "Data page",
      summary: "Show your network next to the business register, and label where each figure comes from.",
      how: [
        "Open the [[Data]] page from the user manual or at /data.",
        "Show the FABRIX network over the register.",
        "Take a screenshot for your report.",
        "Note the source and date under each figure.",
      ],
      note: "Call it activity, not impact, and avoid claiming cause and effect. Reports are more credible for it.",
    },
  ],
  chainTitle: "From platform records to a report",
  chain: [
    { icon: "people", tone: "d1", name: "Members", does: "Act on FABRIX", detail: "Claim, connect, publish and attend events." },
    { icon: "database", tone: "d4", name: "Platform", does: "Records it", detail: "Keeps figures you can read on any date." },
    { icon: "user", tone: "d3", name: "Facilitator", does: "Reads and labels", detail: "Gathers the figures and says what they show." },
    { icon: "eye", tone: "d2", name: "Funder or authority", does: "Reads the report", detail: "Sees activity it can trust." },
  ],
  gains: [
    { icon: "refresh", tone: "d1", title: "Less rework", detail: "Figures come from the platform, not a spreadsheet." },
    { icon: "map", tone: "d2", title: "A map in your report", detail: "Your network next to the register." },
    { icon: "badge", tone: "d4", title: "Honest evidence", detail: "Every figure has a source and a date." },
  ],
};
