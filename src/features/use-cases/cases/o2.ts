import type { UseCase } from "../types";

export const o2: UseCase = {
  id: "o2",
  role: "org",
  code: "O2",
  title: "Find what you need nearby",
  lede: "Search the Marketplace and the Directory for a material, capacity, service or partner, post a Need if nothing fits and follow up in Messages.",
  persona: [
    { label: "Role", value: "Organisation", detail: "Owner or Manager" },
    { label: "Goal", value: "A material, capacity or partner", detail: "That your usual contacts can’t provide" },
    { label: "Main screens", value: "Marketplace, Directory", detail: "Messages" },
  ],
  challenge: "You need something your usual contacts can’t provide. You don’t know who nearby has it, and cold emails often go unanswered.",
  solution: "FABRIX brings together what organisations offer, who they are and a way to message them, so you can search, ask and follow up in one place.",
  steps: [
    {
      title: "Search what’s on offer",
      where: "Marketplace → Offered",
      summary: "Look at what other organisations offer, filtered by type and area.",
      how: [
        "Open [[Marketplace]] and set [[Offered or wanted]] to [[Offered]].",
        "Under [[Activity]], tick what you are looking for.",
        "Type a keyword in [[Search listings]].",
        "Switch to [[Map]] to see who is closest.",
      ],
      note: "Lists only show what is within 100 km by default. If you see nothing, widen the radius or choose [[Everywhere]].",
    },
    {
      title: "Look for organisations, not just listings",
      where: "Directory → In the value chain",
      summary: "Many organisations don’t post listings. Look for those whose profile matches what you need.",
      how: [
        "Open [[Directory]].",
        "Tick the value-chain stages or supporting roles that could help.",
        "Set [[Status]] to [[On FABRIX]].",
        "Open the profiles and read [[About]] and [[Listings]].",
      ],
      note: "Claimable profiles have no team behind them yet. You can connect with them, but nobody will answer a message.",
    },
    {
      title: "Post a Need if nothing fits",
      where: "Marketplace → Add a listing → I need this",
      summary: "Describe what you need so others can find you.",
      how: [
        "Check your VAT or registration number is in [[Profile → A · Identity → Identifiers]].",
        "Click [[Add a listing]] and choose [[I need this]].",
        "Pick the type in [[What is it?]] and a [[Category]].",
        "Add a title, description, quantity and [[Available until]], then click [[Publish listing]].",
      ],
      note: "Tick [[This is a one-off]] if you need it only once. The Need also appears on your profile.",
    },
    {
      title: "Get in touch",
      where: "Contact / Message",
      summary: "Write to the organisation from its listing or profile.",
      how: [
        "On a listing, click [[Contact [organisation]]]; on a profile, click [[Message]].",
        "Say what you need, how much and by when.",
        "Click [[Send message]].",
      ],
      note: "The pre-filled text talks about “your product”. Rewrite it so your request is clear.",
    },
    {
      title: "Follow up and close the loop",
      where: "Messages → Connections",
      summary: "Continue the conversation in Messages, then record the relationship and remove the Need when it is covered.",
      how: [
        "Open [[Messages]] and reply in the conversation.",
        "When you agree, add a [[Supplier / Customer]] Connection if you want it on your profile.",
        "Remove the Need with [[Delete listing]].",
      ],
      note: "FABRIX doesn’t alert you to new messages yet. Check Messages regularly while your Need is open.",
    },
  ],
  chainTitle: "From need to new partner",
  chain: [
    { icon: "org", tone: "d3", name: "Your organisation", does: "Has a need", detail: "Needs a material, capacity, service or partner." },
    { icon: "post", tone: "d1", name: "Marketplace", does: "Shows offers and Needs", detail: "Lets you search offers and post your own Need." },
    { icon: "people", tone: "d2", name: "Other organisation", does: "Has what you need", detail: "Finds your Need or receives your message." },
    { icon: "link", tone: "d4", name: "New partner", does: "Works with you", detail: "The relationship can be shown as a Connection." },
  ],
  gains: [
    { icon: "leaf", tone: "d1", title: "Closer sources", detail: "Find materials and partners nearby." },
    { icon: "post", tone: "d2", title: "A Need that keeps working", detail: "Others can still find your request later." },
    { icon: "people", tone: "d4", title: "New partners", detail: "Contacts you can call on again." },
  ],
};
