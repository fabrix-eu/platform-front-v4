import type { UseCase } from "../types";

export const f6: UseCase = {
  id: "f6",
  role: "fac",
  code: "F6",
  title: "Spot gaps and weak links",
  lede: "Find thin or missing parts of your local chain by filtering the Directory by value-chain stage, reading open Needs and using the Data page map.",
  persona: [
    { label: "Role", value: "Facilitator", detail: "Facilitator account" },
    { label: "Goal", value: "See where the chain is fragile", detail: "Before something breaks" },
    { label: "Main screens", value: "Directory, Marketplace", detail: "Data page" },
  ],
  challenge: "You suspect many members depend on very few suppliers or services, but you can’t see the whole picture.",
  solution: "Reading the Directory stage by stage, together with open Needs and the business register, shows where the chain is thin.",
  steps: [
    {
      title: "Read the chain stage by stage",
      where: "Directory → In the value chain",
      summary: "Filter each stage of the value chain and see how many organisations appear.",
      how: [
        "In [[Directory]], set [[Where]] to your area.",
        "Tick one stage under [[In the value chain]].",
        "Switch to [[Map]] and count.",
        "Repeat for every stage.",
      ],
      note: "Do the same under [[Supporting the chain]]. A missing service can be as fragile as a missing stage.",
    },
    {
      title: "See who depends on whom",
      where: "Profile → Connections",
      summary: "Read the Connections on the profiles of organisations that seem to serve many others.",
      how: [
        "Open the profile.",
        "Read [[Connections]] and the type of each.",
      ],
      note: "Only public Connections show. Ask members as well.",
    },
    {
      title: "Look for Needs nobody answers",
      where: "Marketplace → Wanted",
      summary: "Needs that stay open for a long time can point to a gap.",
      how: [
        "In [[Marketplace]], set [[Wanted]].",
        "Search by keyword.",
        "Note how long each Need has been open.",
      ],
      note: "An open Need is a sign of a gap, not proof. Ask whether it was solved elsewhere.",
    },
    {
      title: "Compare with the business register",
      where: "Data page",
      summary: "Check whether the register shows organisations that could fill the gap but aren’t on FABRIX.",
      how: [
        "Open the [[Data]] page.",
        "Show the register next to the FABRIX network.",
        "Note possible alternatives.",
      ],
      note: "Where FABRIX and the register disagree is useful in itself: it shows where your map is incomplete.",
    },
    {
      title: "Check on the ground and repeat",
      where: "Messages · Events",
      summary: "Talk to members about what you found, and check again in a few months.",
      how: [
        "Message the organisations involved.",
        "Raise the topic at a members’ event.",
        "Note today’s figures and compare later.",
      ],
      note: "Present findings as questions, never as a ranking of who is weak.",
    },
  ],
  chainTitle: "Finding a weak link",
  chain: [
    { icon: "search", tone: "d1", name: "Directory", does: "Shows each stage", detail: "How many organisations per stage." },
    { icon: "post", tone: "d2", name: "Open Needs", does: "Show unmet demand", detail: "Requests nobody has answered." },
    { icon: "database", tone: "d4", name: "Business register", does: "Shows alternatives", detail: "Organisations not yet on FABRIX." },
    { icon: "user", tone: "d3", name: "Facilitator", does: "Checks and acts", detail: "Turns findings into questions for members." },
  ],
  gains: [
    { icon: "bars", tone: "d1", title: "Weak links in view", detail: "Thin stages show up one by one." },
    { icon: "info", tone: "d2", title: "An early warning", detail: "Raise issues before something breaks." },
    { icon: "refresh", tone: "d4", title: "A trend to follow", detail: "Repeating the check shows the direction." },
  ],
};
