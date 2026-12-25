import { work } from "../data/work";

// Everything the dial can be turned to, in order.
export const modes = [
  ...work.map((item) => ({ id: item.slug, label: item.title, item })),
  { id: "process", label: "How I work" },
  { id: "about", label: "About me" },
  { id: "contact", label: "Contact" },
];

// Steps from `current` to mode `i`, the short way round.
export const distance = (i, current) => {
  const half = modes.length / 2;
  return ((((i - current + half) % modes.length) + modes.length) % modes.length) - half;
};
