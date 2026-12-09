import type { UseCase } from "../types";

export const o5: UseCase = {
  id: "o5",
  role: "org",
  code: "O5",
  title: "Know where you stand and plan your next step",
  lede: "Complete the Compass, pick your weakest area, find support in the Directory or the Marketplace, read up in the Learning Hub and review your answers later.",
  persona: [
    { label: "Role", value: "Organisation", detail: "Owner or Manager" },
    { label: "Goal", value: "A clear starting point", detail: "To improve on circularity" },
    { label: "Main screens", value: "Compass, Directory", detail: "Learning Hub" },
  ],
  challenge: "You know you should improve on circularity, but not where to start, who can help or how to tell whether you are improving.",
  solution: "The Compass gives you a private score by area. FABRIX then helps you find support nearby and material to learn from.",
  steps: [
    {
      title: "Complete the Compass",
      where: "Compass",
      summary: "Answer the eight questionnaires. Your answers save as you go.",
      how: [
        "Open [[Compass]].",
        "Click [[Start]] on a questionnaire.",
        "Choose one option per question.",
        "Read [[Your result]] at the end and use [[Continue]] for the rest.",
      ],
      note: "Only your team sees your answers. Your public profile only shows whether the Compass is complete.",
    },
    {
      title: "Pick your weakest area",
      where: "Compass",
      summary: "Compare your scores and choose the area to work on first.",
      how: [
        "Compare the score on each card with the average at the top.",
        "Write down your scores and the date.",
      ],
      note: "The score is a guide for you, not a benchmark. There are no written recommendations or comparisons yet.",
    },
    {
      title: "Find support",
      where: "Directory → Supporting the chain",
      summary: "Look for technology centres, consultancies or services that can help with that area.",
      how: [
        "In [[Directory]], tick [[Research & education]] or [[Technical & consulting]].",
        "Set [[Status]] to [[On FABRIX]].",
        "Also check [[Marketplace → Offered → Services]].",
        "Open a profile and click [[Message]].",
      ],
      note: "If you start working together, you can add the relationship in [[Connections]] as [[R&D]].",
    },
    {
      title: "Read up in the Learning Hub",
      where: "Platform → Learning Hub",
      summary: "Find guides and case studies on the area you want to improve.",
      how: [
        "Open the [[Platform]] menu next to the FABRIX logo.",
        "Choose [[Learning Hub]].",
        "Browse the guides and case studies.",
      ],
      note: "The Learning Hub is a separate site (learn.fabrixproject.eu).",
    },
    {
      title: "Review your answers later",
      where: "Compass → Review",
      summary: "After some months, answer the questionnaire again to see whether anything has changed.",
      how: [
        "Open the questionnaire with [[Review]].",
        "Change the answers that are no longer true.",
        "Compare the result with the score you wrote down.",
      ],
      note: "In Review, answers save instantly with no confirmation. Write down your previous score first.",
    },
  ],
  chainTitle: "From score to improvement",
  chain: [
    { icon: "org", tone: "d3", name: "Your organisation", does: "Takes the Compass", detail: "Gets a private score by area." },
    { icon: "people", tone: "d1", name: "Support organisation", does: "Helps you improve", detail: "A technology centre or consultancy found in the Directory." },
    { icon: "book", tone: "d2", name: "Learning Hub", does: "Gives you material", detail: "Guides and case studies to learn from." },
    { icon: "refresh", tone: "d4", name: "Review", does: "Shows progress", detail: "Answering again shows whether you improved." },
  ],
  gains: [
    { icon: "compass", tone: "d1", title: "Know where you stand", detail: "A private score, area by area." },
    { icon: "message", tone: "d2", title: "A first step", detail: "Know who to ask for help." },
    { icon: "refresh", tone: "d4", title: "Measure change", detail: "See whether you are improving." },
  ],
};
