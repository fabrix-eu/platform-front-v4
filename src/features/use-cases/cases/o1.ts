import type { UseCase } from "../types";

export const o1: UseCase = {
  id: "o1",
  role: "org",
  code: "O1",
  title: "Improve your chances of getting found",
  lede: "Claim or create your profile, describe what you do in the terms others search for, show proof of how you work and share one link with buyers and partners.",
  persona: [
    { label: "Role", value: "Organisation", detail: "Owner or Manager" },
    { label: "Goal", value: "To be found", detail: "By buyers and partners" },
    { label: "Main screens", value: "Directory, Profile", detail: "Connections, Public view" },
  ],
  challenge: "A buyer or partner looks for organisations like yours and finds nothing, or only a half-finished profile. What you do and how you work is spread across your website, emails and PDFs.",
  solution: "A complete FABRIX profile puts it all in one place. It appears in the Directory filters others use, and you decide which relationships are public.",
  steps: [
    {
      title: "Claim or create your profile",
      where: "Directory → Claim this profile",
      summary: "A partner may already have added your organisation. If so, claim that profile; if not, create one.",
      how: [
        "Sign in and open [[Directory]].",
        "Search your name in [[Search organisations]], with [[Where]] set to [[Everywhere]].",
        "If you find it marked Claimable, click [[Claim this profile]].",
        "If it isn’t there, use the organisation selector → [[Add an organisation]].",
      ],
      note: "The FABRIX team approves each claim, so it can take a little while. Search before creating, to avoid a duplicate profile.",
    },
    {
      title: "Describe what you do",
      where: "Profile → A · Identity, B · What you do",
      summary: "Write a clear description and choose the value-chain stage, supporting roles and materials that others filter by.",
      how: [
        "Open [[Profile → Edit profile]].",
        "In [[A · Identity]], write the one-line and long description and add your address.",
        "In [[B · What you do]], choose your value-chain stages and add your materials.",
        "Save each section until the ring shows [[5/5]].",
      ],
      note: "[[Search organisations]] only looks at names. People who don’t know you find you through [[In the value chain]] and [[Where]]. Avoid asterisks and links in descriptions: for now they show as plain text.",
    },
    {
      title: "Add certifications and photos",
      where: "Profile → E · Certifications, Photos & media",
      summary: "Show the certifications you hold and what your workplace looks like.",
      how: [
        "In [[E · Certifications]], tick the ones you hold or type another.",
        "In [[Photos & media]], upload your logo, a banner and photos of your work.",
        "Save both sections.",
      ],
      note: "FABRIX doesn’t check certifications; each organisation declares its own. Keep your certificates to hand in case someone asks.",
    },
    {
      title: "Choose which relationships to show",
      where: "Connections → Add a connection",
      summary: "Add the Connections you are happy to make public, such as research partners or networks you belong to.",
      how: [
        "Click [[Add a connection]].",
        "Type at least two letters of the name and pick it from the list.",
        "Choose the type of relationship, for example [[R&D]] or [[Membership]].",
      ],
      note: "Every Connection appears on your public profile. If a partner adds one from its side it shows as “them → you”, and the × on each row removes it. [[C · Size & reach]] always stays private.",
    },
    {
      title: "Check and share your profile",
      where: "Profile → Public view",
      summary: "See your profile as others do, then share the link.",
      how: [
        "Open the [[Public view]] tab.",
        "Check each block.",
        "Copy the address (/organizations/[name]) and send it.",
      ],
      note: "Logos and banners can come out cropped. Check them before sharing.",
    },
  ],
  chainTitle: "How others find you",
  chain: [
    { icon: "org", tone: "d3", name: "Your organisation", does: "Completes its profile", detail: "Fills in what it does, where and with which materials." },
    { icon: "search", tone: "d1", name: "Directory", does: "Shows you in filters", detail: "Lists you under your value-chain stage and area." },
    { icon: "shop", tone: "d2", name: "Buyer or partner", does: "Searches and finds you", detail: "Filters by stage and area and opens your profile." },
    { icon: "message", tone: "d4", name: "First contact", does: "Writes to you", detail: "Sends a Message, or contacts you with the details on your profile." },
  ],
  gains: [
    { icon: "eye", tone: "d1", title: "Found in the right filters", detail: "You appear when others filter by stage and area." },
    { icon: "badge", tone: "d2", title: "One link to share", detail: "Everything about your work in one place." },
    { icon: "lock", tone: "d4", title: "Control over what’s public", detail: "You choose the relationships shown; your figures stay private." },
  ],
};
