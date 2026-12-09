import type { UseCase } from "../types";

export const f4: UseCase = {
  id: "f4",
  role: "fac",
  code: "F4",
  title: "Make the right introduction",
  lede: "Spot open Needs and Offers that fit, introduce the organisations by Message and bring them together at an event.",
  persona: [
    { label: "Role", value: "Facilitator", detail: "Facilitator account" },
    { label: "Goal", value: "Good matches", detail: "Between members who don’t know each other" },
    { label: "Main screens", value: "Marketplace, Messages", detail: "Events" },
  ],
  challenge: "One member needs something that another member offers, but they don’t know each other.",
  solution: "FABRIX shows open Needs and Offers in one place. You know the members, so you can make the introduction yourself.",
  steps: [
    {
      title: "Look at open Needs and Offers",
      where: "Marketplace → Wanted · Offered",
      summary: "Read what members in your area ask for and offer.",
      how: [
        "Open [[Marketplace]] and keep [[Location]] near.",
        "Set [[Wanted]] and read the Needs.",
        "Switch to [[Offered]] and look for matches.",
        "Use [[List]] to scan quickly.",
      ],
      note: "Many members never post. Check the Directory too.",
    },
    {
      title: "Check both sides can answer",
      where: "Directory → Profile",
      summary: "Make sure both organisations are On FABRIX and the match makes sense.",
      how: [
        "Open both profiles.",
        "Read [[About]], [[Listings]] and [[Connections]].",
        "Check that both are On FABRIX.",
      ],
      note: "Claimable organisations can’t receive messages. Help them claim first (see F2).",
    },
    {
      title: "Introduce them by Message",
      where: "Profile → Message",
      summary: "Write to each side, explain why they should talk and include the other’s profile link.",
      how: [
        "On the first profile, click [[Message]] and explain the match.",
        "Paste the other organisation’s profile address.",
        "Do the same on the other side.",
      ],
      note: "There are no group conversations, so each side gets its own message. Only share what is on the public profile.",
    },
    {
      title: "Bring them together at an event",
      where: "Events",
      summary: "Invite both to an event where they can meet.",
      how: [
        "Publish an event with [[Add an event]], or use one already planned.",
        "Send both the link.",
        "Check [[Are you coming?]].",
      ],
      note: "Meeting in person first makes online follow-up much more likely.",
    },
    {
      title: "Let them take it from there",
      where: "Connections",
      summary: "Step back once they talk directly, and suggest recording the relationship if both want it public.",
      how: [
        "Ask each side how it went.",
        "Suggest a Connection if both agree.",
      ],
      note: "Showing who works with whom is each organisation’s choice.",
    },
  ],
  chainTitle: "One introduction, two partners",
  chain: [
    { icon: "post", tone: "d1", name: "Organisation A", does: "Has a Need", detail: "Posts what it is looking for." },
    { icon: "user", tone: "d3", name: "Facilitator", does: "Makes the match", detail: "Knows both and introduces them." },
    { icon: "org", tone: "d2", name: "Organisation B", does: "Has the offer", detail: "Has the capacity, material or service." },
    { icon: "link", tone: "d4", name: "New relationship", does: "Starts working together", detail: "Can be shown as a Connection." },
  ],
  gains: [
    { icon: "link", tone: "d1", title: "A match that fits", detail: "Based on knowing the members." },
    { icon: "people", tone: "d2", title: "Met in person", detail: "An event turns a message into a relationship." },
    { icon: "refresh", tone: "d4", title: "A livelier network", detail: "Members see the network bring them work." },
  ],
};
