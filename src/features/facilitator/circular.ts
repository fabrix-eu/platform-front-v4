const CIRCULAR_LABELS: Record<string, string> = {
  recycled_materials: "Recycled materials",
  recycling: "Recycling",
  upcycling: "Upcycling",
  repair: "Repair",
  second_hand: "Second hand",
  offcuts: "Offcuts & deadstock",
  eco_design: "Eco-design",
  rental: "Rental",
};

/** A circular practice found on an organisation's website, by its key. */
export const circularLabel = (key: string) => CIRCULAR_LABELS[key] ?? key;
