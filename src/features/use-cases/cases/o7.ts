import type { UseCase } from "../types";

export const o7: UseCase = {
  id: "o7",
  role: "org",
  code: "O7",
  title: "Keep your profile working when people change",
  lede: "Invite colleagues, use roles and the shared inbox, request to join an existing team and switch between organisations.",
  persona: [
    { label: "Role", value: "Organisation", detail: "Owner" },
    { label: "Goal", value: "A profile that doesn’t depend on one person", detail: "When people join or leave" },
    { label: "Main screens", value: "Profile → Team", detail: "Messages, organisation selector" },
  ],
  challenge: "Often one person sets up the profile and answers every message. If that person leaves, nobody else can log in or reply.",
  solution: "On FABRIX the profile belongs to the organisation, not to one person. A team shares the profile and the inbox, and one person can act for several organisations.",
  steps: [
    {
      title: "Check who is on your team",
      where: "Profile → Team",
      summary: "See who has access and with which role.",
      how: [
        "Open [[Profile]] and the [[Team]] tab.",
        "Check the members, their roles and what each role can do.",
      ],
      note: "Owners invite, accept and remove members and change roles. Managers can do everything else, including publishing and messaging.",
    },
    {
      title: "Invite colleagues",
      where: "Team → Invite colleague",
      summary: "Add colleagues so the profile doesn’t depend on one person.",
      how: [
        "In [[Team]], click [[Invite colleague]].",
        "Type their email and send.",
        "Once they join, change their role with the [[…]] menu if needed.",
      ],
      note: "Invitations always give the Manager role. An Owner can change it afterwards.",
    },
    {
      title: "Request to join an existing team",
      where: "Directory → Request to join",
      summary: "If your organisation is already on FABRIX, ask to join its team instead of creating a new profile.",
      how: [
        "Find your organisation in [[Directory]].",
        "Click [[Request to join]].",
        "An Owner accepts the request.",
      ],
      note: "Owners get a [[Join request received]] notice.",
    },
    {
      title: "Hand over before someone leaves",
      where: "Team → … → Role",
      summary: "Make sure another person is Owner before the current one leaves.",
      how: [
        "In [[Team]], open the [[…]] menu next to a colleague and make them [[Owner]].",
        "Then the person leaving can leave the team.",
      ],
      note: "There is always at least one Owner: the last one can’t leave or be removed, so hand over first.",
    },
    {
      title: "Share the inbox and switch organisations",
      where: "Messages · Organisation selector",
      summary: "Your team answers from one inbox, and you can act for more than one organisation.",
      how: [
        "In [[Messages]], reply as your organisation; your name appears as the signature.",
        "To act for another organisation, pick it in the selector under the logo.",
        "To add one, choose [[Add an organisation]].",
      ],
      note: "Everything you publish or send goes out as the organisation shown in the selector. Check it before posting.",
    },
  ],
  chainTitle: "Who keeps the profile alive",
  chain: [
    { icon: "badge", tone: "d3", name: "Owner", does: "Manages the team", detail: "Invites, accepts and removes members and changes roles." },
    { icon: "edit", tone: "d1", name: "Manager", does: "Keeps it up to date", detail: "Edits the profile and listings." },
    { icon: "message", tone: "d2", name: "Shared inbox", does: "Answers together", detail: "The whole team sees and replies to messages." },
    { icon: "org", tone: "d4", name: "Your organisation", does: "Stays reachable", detail: "Whoever joins or leaves." },
  ],
  gains: [
    { icon: "people", tone: "d1", title: "No single point of failure", detail: "The profile survives people leaving." },
    { icon: "message", tone: "d2", title: "One shared inbox", detail: "Everyone sees the same conversations." },
    { icon: "swap", tone: "d4", title: "Several organisations, one login", detail: "Switch between them easily." },
  ],
};
