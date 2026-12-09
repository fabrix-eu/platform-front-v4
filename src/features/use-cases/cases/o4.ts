import type { UseCase } from "../types";

export const o4: UseCase = {
  id: "o4",
  role: "org",
  code: "O4",
  title: "Turn leftovers into someone else’s input",
  lede: "Find organisations that can use your offcuts or by-products, offer them on the Marketplace and record the relationship as Industrial symbiosis.",
  persona: [
    { label: "Role", value: "Organisation", detail: "Owner or Manager" },
    { label: "Goal", value: "A use for your leftovers", detail: "Instead of paying to dispose of them" },
    { label: "Main screens", value: "Directory, Marketplace", detail: "Connections" },
  ],
  challenge: "Your production leaves offcuts or by-products that end up as waste. Someone could use them, but you don’t know who.",
  solution: "FABRIX helps you find recoverers and other users of the material, offer it where they look, and show the exchange on both profiles.",
  steps: [
    {
      title: "Find who could use it",
      where: "Directory → In the value chain",
      summary: "Look for recoverers and for organisations already asking for this kind of material.",
      how: [
        "In [[Directory]], tick [[07 Collection & recovery]] and set [[Status]] to [[On FABRIX]].",
        "In [[Marketplace]], set [[Wanted]] and search for your material.",
        "Open the profiles that fit.",
      ],
      note: "The best user is not always a recycler. Another maker may use the material as it is.",
    },
    {
      title: "Offer your leftovers",
      where: "Marketplace → Add a listing → I’m offering this",
      summary: "Describe the material, how much you have regularly and how it can be collected.",
      how: [
        "Click [[Add a listing]] and choose [[I’m offering this]].",
        "Pick [[Equipment, goods & materials]] and a [[Category]].",
        "Leave [[This is a one-off]] unticked if you produce it regularly.",
        "Add photos and click [[Publish listing]].",
      ],
      note: "Say whether the material needs to be collected. Transport companies may answer under [[Logistics & storage]].",
    },
    {
      title: "Agree the terms",
      where: "Messages",
      summary: "Agree quantities, sorting and collection with whoever is interested.",
      how: [
        "Open [[Messages]] and pick the conversation.",
        "Suggest a visit so they can see the material.",
      ],
      note: "There’s no alert for new messages yet. Check Messages while your listing is live.",
    },
    {
      title: "Record the symbiosis",
      where: "Connections → Add a connection",
      summary: "Add the relationship so both profiles show that one organisation’s leftovers are the other’s input.",
      how: [
        "Go to [[Connections → Add a connection]].",
        "Pick the organisation.",
        "Choose [[Industrial symbiosis]].",
        "If it isn’t on FABRIX, use [[Add it and invite them to claim it]].",
      ],
      note: "The other organisation can remove the Connection if it prefers not to show it.",
    },
    {
      title: "Keep the listing up to date",
      where: "Listing → Edit listing",
      summary: "Update quantities when a partner takes most of the material, or remove the listing.",
      how: [
        "Open your listing.",
        "Click [[Edit listing]] to change quantity or text.",
        "Click [[Delete listing]] if nothing is left.",
      ],
      note: "An out-of-date listing brings messages you can’t answer.",
    },
  ],
  chainTitle: "Leftovers become an input",
  chain: [
    { icon: "org", tone: "d3", name: "Your organisation", does: "Produces leftovers", detail: "Offcuts or by-products from its own production." },
    { icon: "refresh", tone: "d1", name: "Recoverer", does: "Collects and sorts", detail: "Prepares the material for a new use." },
    { icon: "gear", tone: "d2", name: "Another maker", does: "Uses it as input", detail: "Turns the material into a new product." },
    { icon: "link", tone: "d4", name: "Industrial symbiosis", does: "Shown on both profiles", detail: "The exchange is visible to the network." },
  ],
  gains: [
    { icon: "leaf", tone: "d1", title: "Less waste", detail: "Fewer leftovers to pay to dispose of." },
    { icon: "refresh", tone: "d2", title: "A regular outlet", detail: "A partner that takes the material regularly." },
    { icon: "link", tone: "d4", title: "A visible symbiosis", detail: "Both profiles show the exchange." },
  ],
};
