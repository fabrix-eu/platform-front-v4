import type { UseCase } from "../types";

export const o6: UseCase = {
  id: "o6",
  role: "org",
  code: "O6",
  title: "Stay in the loop",
  lede: "Find and answer events, publish your own and set up notifications so you don’t miss activity near you.",
  persona: [
    { label: "Role", value: "Organisation", detail: "Owner or Manager" },
    { label: "Goal", value: "Hear about things in time", detail: "And be part of the local network" },
    { label: "Main screens", value: "Events, Settings", detail: "Notifications" },
  ],
  challenge: "You hear about workshops, markets or calls too late, or not at all. Without time to look around, it is easy to feel cut off.",
  solution: "FABRIX gathers events on one calendar and map, lets you publish your own and can email you when something new appears nearby.",
  steps: [
    {
      title: "Set up your notifications",
      where: "Settings → Notifications",
      summary: "Turn on email for new events and new organisations near you.",
      how: [
        "Click your name at the bottom of the sidebar and choose [[Settings]].",
        "Open the [[Notifications]] tab.",
        "Switch on [[Email]] for [[New event]] and [[New organisation near you]].",
      ],
      note: "Email is off by default. There is no notice for new messages yet, so check [[Messages]] yourself.",
    },
    {
      title: "Find events",
      where: "Events → Upcoming",
      summary: "See what is coming up near you, and who usually organises events.",
      how: [
        "Open [[Events]].",
        "Set [[When]] to [[Upcoming]].",
        "Switch to [[Map]] or [[List]].",
        "Check [[Past]] to see who organises regularly.",
      ],
      note: "If nothing appears, widen the radius or choose [[Everywhere]]. Online events are listed too.",
    },
    {
      title: "Answer an event",
      where: "Event → Are you coming?",
      summary: "Tell the organiser whether you will attend.",
      how: [
        "Open the event.",
        "In [[Are you coming?]], click [[Going]], [[Maybe]] or [[Can’t go]].",
        "See who else is going.",
      ],
      note: "You answer as your organisation, so your whole team sees it.",
    },
    {
      title: "Publish your own event",
      where: "Events → Add an event",
      summary: "An open day, a workshop or a talk: publish it so others can find it.",
      how: [
        "Click [[Add an event]].",
        "Fill in [[What is it?]], [[When?]] and [[What happens there?]].",
        "Add the address, or switch on [[This one happens online]] and paste the link.",
        "Click [[Publish event]].",
      ],
      note: "Online links are public. Publish each date of a recurring event separately.",
    },
    {
      title: "Follow up with who you met",
      where: "Directory → Message",
      summary: "After an event, write to the organisations you want to stay in touch with.",
      how: [
        "Find the organisation in [[Directory]].",
        "Click [[Message]] and send a short note.",
      ],
      note: "You can’t start a conversation from the [[Messages]] page; start it from a profile or a listing.",
    },
  ],
  chainTitle: "How you stay connected",
  chain: [
    { icon: "bell", tone: "d1", name: "Notifications", does: "Tell you what’s new", detail: "Email when something appears nearby." },
    { icon: "calendar", tone: "d2", name: "Events", does: "Bring people together", detail: "A calendar and map of what is happening." },
    { icon: "org", tone: "d3", name: "Your organisation", does: "Takes part", detail: "Answers events and publishes its own." },
    { icon: "message", tone: "d4", name: "Messages", does: "Keep the contact", detail: "Follow up with the people you met." },
  ],
  gains: [
    { icon: "bell", tone: "d1", title: "Hear in time", detail: "Get an email when something new appears." },
    { icon: "people", tone: "d2", title: "Part of the network", detail: "Meet other organisations face to face." },
    { icon: "eye", tone: "d4", title: "Be seen", detail: "Your events appear on the map." },
  ],
};
