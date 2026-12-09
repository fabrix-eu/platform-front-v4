import type { UseCase } from "../types";

export const f2: UseCase = {
  id: "f2",
  role: "fac",
  code: "F2",
  title: "Get organisations to claim their place",
  lede: "Organisations can appear on the map and be connected without being active, but they need to claim their profile to receive messages. Approach them and support the claim, for example at an event.",
  persona: [
    { label: "Role", value: "Facilitator", detail: "Facilitator account" },
    { label: "Goal", value: "Members who can answer", detail: "Not just dots on a map" },
    { label: "Main screens", value: "Directory, Events", detail: "Messages" },
  ],
  challenge: "You have added organisations to the map, but nobody manages their profiles. Messages sent to them reach no one.",
  solution: "FABRIX shows which profiles are still Claimable. A personal approach and a short session help owners claim them.",
  steps: [
    {
      title: "Choose who to approach first",
      where: "Directory → Status → Claimable",
      summary: "List the profiles still unclaimed and start with those others are most likely to contact.",
      how: [
        "In [[Directory]], set [[Where]] to your area and [[Status]] to [[Claimable]].",
        "Check which ones match open Needs on the [[Marketplace]].",
      ],
      note: "A Claimable profile still appears on the map and can be connected. Claiming adds the team that can reply.",
    },
    {
      title: "Talk to the owner in person",
      where: "In person",
      summary: "Explain who added the profile, why, and what is public and private.",
      how: [
        "Say you added it while mapping the local network.",
        "Show what is public: that the organisation exists and what it does.",
        "Explain what stays private: its figures and, if it wishes, who it works with.",
        "Offer to help claim it, or to remove it.",
      ],
      note: "Some small or informal businesses have good reasons not to be listed. Respect a no.",
    },
    {
      title: "Organise a claim session",
      where: "Events → Add an event",
      summary: "A short session where owners can claim their profile with your help.",
      how: [
        "Click [[Add an event]].",
        "Fill in [[What is it?]], [[When?]] and [[What happens there?]].",
        "Ask people to bring a phone or laptop and their VAT number.",
        "Click [[Publish event]].",
      ],
      note: "People without an account can read the event; they answer [[Are you coming?]] once signed in.",
    },
    {
      title: "Guide them through the claim",
      where: "Directory → Claim this profile",
      summary: "Each owner creates an account, claims the profile and fills in the essentials.",
      how: [
        "The owner signs up with email and password.",
        "Finds the organisation in [[Directory]] and clicks [[Claim this profile]].",
        "Once approved, completes [[Profile → Edit profile]] to [[5/5]].",
      ],
      note: "The FABRIX team approves each claim, so the profile may switch to On FABRIX later. Tell owners to expect it.",
    },
    {
      title: "Follow up",
      where: "Directory → Status → On FABRIX",
      summary: "Check who has claimed and welcome them.",
      how: [
        "Filter [[Directory]] by [[On FABRIX]].",
        "Open each new profile and click [[Message]].",
        "Contact those still pending.",
      ],
      note: "Turn on [[Organisation claimed]] in [[Settings → Notifications]] to hear when a claim goes through.",
    },
  ],
  chainTitle: "From a dot on the map to a member who answers",
  chain: [
    { icon: "user", tone: "d3", name: "Facilitator", does: "Adds and explains", detail: "Adds the organisation and explains it in person." },
    { icon: "org", tone: "d1", name: "Owner", does: "Claims the profile", detail: "Takes it over and checks what is public." },
    { icon: "check", tone: "d4", name: "FABRIX team", does: "Approves the claim", detail: "Confirms the owner can manage the profile." },
    { icon: "message", tone: "d2", name: "Others", does: "Get a reply", detail: "Messages now reach a real team." },
  ],
  gains: [
    { icon: "message", tone: "d1", title: "Members who can answer", detail: "Messages reach a real team." },
    { icon: "lock", tone: "d2", title: "Trust through clarity", detail: "Owners know what is public before they claim." },
    { icon: "people", tone: "d4", title: "A face to the network", detail: "A person, not the platform, makes the approach." },
  ],
};
