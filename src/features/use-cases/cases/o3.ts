import type { UseCase } from "../types";

export const o3: UseCase = {
  id: "o3",
  role: "org",
  code: "O3",
  title: "Keep your machines running",
  lede: "When you expect idle capacity or surplus stock, check open Needs first, decide what to offer and for how long, publish it and keep it up to date.",
  persona: [
    { label: "Role", value: "Organisation", detail: "Owner or Manager" },
    { label: "Goal", value: "Use idle capacity and surplus stock", detail: "In quiet periods" },
    { label: "Main screens", value: "Marketplace", detail: "Messages" },
  ],
  challenge: "Some weeks your machines stand still, or you have stock left over. Only your regular clients know, so the capacity goes unused.",
  solution: "On FABRIX you can answer what others already need, and publish what you have left so anyone looking for it can find you.",
  steps: [
    {
      title: "Check open Needs first",
      where: "Marketplace → Wanted",
      summary: "Someone may already be looking for what you have. Answering is quicker than waiting.",
      how: [
        "Open [[Marketplace]] and set [[Offered or wanted]] to [[Wanted]].",
        "Under [[Activity]], tick [[Capacities]], [[Services]] or [[Equipment, goods & materials]].",
        "Open a matching Need and click [[Contact [organisation]]].",
      ],
      note: "Widen [[Location]] if nothing appears nearby; there are still few Needs.",
    },
    {
      title: "Decide what to offer and for how long",
      where: "Add a listing → What is it?",
      summary: "Capacity you can offer again and again is an ongoing listing. Stock that goes once it is sold is a one-off.",
      how: [
        "Note which machines or services are free, and when.",
        "Note the stock you want to sell, and how much.",
        "Check your VAT number is in [[A · Identity → Identifiers]].",
      ],
      note: "Buyers can filter by [[Timing]] (One-off or Ongoing), so choose carefully.",
    },
    {
      title: "Publish your offer",
      where: "Marketplace → Add a listing",
      summary: "Create one listing for each thing you offer, with photos and an end date.",
      how: [
        "Click [[Add a listing]] and choose [[I’m offering this]].",
        "For capacity, pick [[Capacities]]; for stock, [[Equipment, goods & materials]].",
        "Tick [[This is a one-off]] only if it goes once.",
        "Add [[Available until]] and photos, then click [[Publish listing]].",
      ],
      note: "Avoid asterisks and links in descriptions: for now they show as plain text.",
    },
    {
      title: "Answer the people who write",
      where: "Messages",
      summary: "Reply to enquiries and agree the details, such as a trial run or a visit.",
      how: [
        "Open [[Messages]] and pick the conversation.",
        "Reply in the box marked [[Replying as [your organisation]]].",
      ],
      note: "There’s no alert for new messages yet. Agree who in your team checks the shared inbox.",
    },
    {
      title: "Adjust it as plans change",
      where: "Listing → Edit listing",
      summary: "Change the dates when your plans change, and remove the listing when it is no longer available.",
      how: [
        "Open your listing from [[Marketplace]] or [[Profile → D · Offers & needs]].",
        "Click [[Edit listing]] to change dates or text.",
        "Click [[Delete listing]] to remove it.",
      ],
      note: "You don’t have to add clients as Connections. Many organisations prefer not to show who they work for.",
    },
  ],
  chainTitle: "Spare capacity goes back into use",
  chain: [
    { icon: "org", tone: "d3", name: "Your organisation", does: "Has spare capacity", detail: "Expects idle machines or surplus stock." },
    { icon: "post", tone: "d1", name: "Marketplace", does: "Shows your offer", detail: "Lists it for anyone filtering by that type." },
    { icon: "people", tone: "d2", name: "Another organisation", does: "Needs it", detail: "Finds your offer and writes to you." },
    { icon: "gear", tone: "d4", name: "Put to use", does: "Nothing stands still", detail: "Capacity and stock are used instead of wasted." },
  ],
  gains: [
    { icon: "gear", tone: "d1", title: "Busy machines", detail: "Income in weeks that used to be quiet." },
    { icon: "people", tone: "d2", title: "New clients", detail: "Reach organisations beyond your usual contacts." },
    { icon: "leaf", tone: "d4", title: "Less dead stock", detail: "Surplus goes to someone who will use it." },
  ],
};
