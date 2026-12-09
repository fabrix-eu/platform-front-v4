import type { UseCase } from "../types";

export const v3: UseCase = {
  id: "v3",
  role: "view",
  code: "V3",
  title: "From observer to participant",
  lede: "If you have been browsing as a consultant, training centre or funder, create or claim your organisation and start publishing services or events.",
  persona: [
    { label: "Role", value: "Viewer, then Owner", detail: "Of your organisation’s profile" },
    { label: "Goal", value: "Take part in the network", detail: "Offer services and events" },
    { label: "Main screens", value: "Directory, Marketplace", detail: "Events, Messages" },
  ],
  challenge: "As a Viewer you can read everything, but you can’t publish, connect or reply. Organisations asking for help like yours never hear from you.",
  solution: "Creating or claiming an organisation turns your account into a working profile. You can list services, publish events and answer Needs.",
  steps: [
    {
      title: "Check if your organisation is listed",
      where: "Directory → Search organisations",
      summary: "A partner may already have added it.",
      how: [
        "In [[Directory]], set [[Where]] to [[Everywhere]] and search the name.",
        "If it is Claimable, click [[Claim this profile]].",
        "If not, go to the next step.",
      ],
      note: "Try different spellings first. A duplicate profile makes both harder to find.",
    },
    {
      title: "Create your organisation",
      where: "Organisation selector → Add an organisation",
      summary: "Create the profile and fill in the essentials.",
      how: [
        "Open the organisation selector and choose [[Add an organisation]].",
        "In [[A · Identity]], add the name, address, contact and VAT number.",
        "In [[B · What you do]], tick your supporting roles.",
        "Check that the ring shows [[5/5]].",
      ],
      note: "You need the VAT number to publish on the Marketplace. As creator you become the Owner.",
    },
    {
      title: "List your services",
      where: "Marketplace → Add a listing → I’m offering this",
      summary: "Describe what you offer, to whom and how.",
      how: [
        "Click [[Add a listing]] and choose [[I’m offering this]].",
        "Pick [[Services]] and a [[Category]].",
        "Write a clear title and description.",
        "Click [[Publish listing]].",
      ],
      note: "Be concrete: what, for whom and how long. Avoid asterisks and links; they show as plain text.",
    },
    {
      title: "Publish an event",
      where: "Events → Add an event",
      summary: "A training session, webinar or open call.",
      how: [
        "Click [[Add an event]] and fill in the details.",
        "Add the address, or switch on [[This one happens online]] and paste the link.",
        "Click [[Publish event]].",
      ],
      note: "Online links are public.",
    },
    {
      title: "Answer Needs that fit",
      where: "Marketplace → Wanted",
      summary: "Write to organisations that have asked for what you offer.",
      how: [
        "In [[Marketplace]], set [[Wanted]].",
        "Open a Need and click [[Contact [organisation]]].",
        "Write about their need, not your brochure.",
      ],
      note: "Only write about what an organisation has asked for. Unrequested sales messages damage trust in the network.",
    },
  ],
  chainTitle: "From reading to taking part",
  chain: [
    { icon: "eye", tone: "d1", name: "Viewer", does: "Reads the network", detail: "Learns who is active and what they need." },
    { icon: "org", tone: "d3", name: "Your organisation", does: "Joins", detail: "Gets a profile, listings and events." },
    { icon: "post", tone: "d2", name: "Organisation with a Need", does: "Asks for help", detail: "Gets a relevant answer." },
    { icon: "calendar", tone: "d4", name: "Event attendees", does: "Learn together", detail: "Join your session and follow up." },
  ],
  gains: [
    { icon: "eye", tone: "d1", title: "A visible offer", detail: "Your services appear where others look." },
    { icon: "message", tone: "d2", title: "Answer real Needs", detail: "Write to organisations that asked." },
    { icon: "people", tone: "d4", title: "A place in the network", detail: "Move from watching to taking part." },
  ],
};
