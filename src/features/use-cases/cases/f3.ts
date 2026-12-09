import type { UseCase } from "../types";

export const f3: UseCase = {
  id: "f3",
  role: "fac",
  code: "F3",
  title: "Build trust as a facilitator",
  lede: "Complete your own profile, meet people at events in person or online, write to them one by one and show Membership on members’ profiles.",
  persona: [
    { label: "Role", value: "Facilitator", detail: "Facilitator account" },
    { label: "Goal", value: "To be known and trusted", detail: "By organisations wary of new platforms" },
    { label: "Main screens", value: "Profile, Events", detail: "Messages, Connections" },
  ],
  challenge: "Many organisations have seen platforms come and go. A message from someone they don’t know, asking them to join, is easy to ignore.",
  solution: "FABRIX gives you a public profile, events to meet people, one-to-one messages and Membership links that both sides can see.",
  steps: [
    {
      title: "Complete your own profile",
      where: "Profile → Edit profile",
      summary: "Say clearly who you are, what you do as facilitator and who funds the work.",
      how: [
        "In [[A · Identity]], write your description and contact details.",
        "In [[B · What you do]], tick your supporting roles.",
        "In [[Photos & media]], add a logo and a photo of your team.",
        "Check [[Public view]].",
      ],
      note: "Say who funds your work. Being open about it answers the first question people ask.",
    },
    {
      title: "Meet people at events",
      where: "Events → Add an event",
      summary: "Hold a meeting in person, and an online session for those who can’t come.",
      how: [
        "Click [[Add an event]] and fill in the details.",
        "For a meeting in person, add the address.",
        "For an online session, switch on [[This one happens online]] and paste the link.",
        "Click [[Publish event]].",
      ],
      note: "Online links are public. Check [[Are you coming?]] to see who plans to attend.",
    },
    {
      title: "Write to members one by one",
      where: "Directory → Message",
      summary: "Send each member a short personal message.",
      how: [
        "Open the member’s profile in [[Directory]].",
        "Click [[Message]], write a few lines and send.",
        "Follow replies in [[Messages]].",
      ],
      note: "There is no message to all members at once, and a personal note builds more trust. Claimable members can’t receive messages.",
    },
    {
      title: "Show Membership on both sides",
      where: "Connections → Membership",
      summary: "Record each member’s link to your network, and ask them to confirm it from their side.",
      how: [
        "Go to [[Connections → Add a connection]], pick the member and choose [[Membership]].",
        "Ask the member to add it from their profile too.",
      ],
      note: "A link added by both sides shows “you → them” and “them → you”.",
    },
    {
      title: "Keep in regular contact",
      where: "Events · Messages",
      summary: "Hold events regularly and answer messages quickly.",
      how: [
        "Publish the next event soon after the last one.",
        "Check [[Messages]] regularly.",
      ],
      note: "There’s no alert for new messages yet. A slow reply can undo a good first meeting.",
    },
  ],
  chainTitle: "How trust builds up",
  chain: [
    { icon: "user", tone: "d3", name: "Your profile", does: "Shows who you are", detail: "Who you are, what you do and who funds you." },
    { icon: "calendar", tone: "d1", name: "Events", does: "Meet face to face", detail: "People put a face to your name." },
    { icon: "message", tone: "d2", name: "Messages", does: "One to one", detail: "Each member hears from you directly." },
    { icon: "link", tone: "d4", name: "Membership", does: "Confirmed by both", detail: "Both profiles show the link." },
  ],
  gains: [
    { icon: "user", tone: "d1", title: "A known face", detail: "Members know who you are." },
    { icon: "people", tone: "d2", title: "Contact in person", detail: "Events take the first step off the screen." },
    { icon: "link", tone: "d4", title: "Two-way membership", detail: "Both profiles show the link." },
  ],
};
