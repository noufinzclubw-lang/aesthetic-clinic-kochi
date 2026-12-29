// Kept separate from the full treatment content so the header stays light in the browser.
export const nav: [string, string][] = [["Home", "/"], ["About", "/about"], ["Treatments", "/treatments"], ["Results", "/results"], ["Journal", "/journal"], ["Contact", "/contact"]];
export const navTreatments: { title: string; items: [string, string][] }[] = [
  { title: "Skin", items: [["Microneedling", "/treatments/microneedling-kochi"], ["Chemical peels", "/treatments/chemical-peel-kochi"], ["Mesotherapy", "/treatments/mesotherapy-kochi"]] },
  { title: "Hair and laser", items: [["PRP therapy", "/treatments/prp-hair-treatment-kochi"], ["GFC treatment", "/treatments/gfc-hair-treatment-kochi"], ["Laser hair reduction", "/treatments/laser-hair-reduction-kochi"], ["For men", "/treatments/for-men"]] },
];
export const treatmentNames: Record<string, string> = Object.fromEntries(navTreatments.flatMap((g) => g.items.map(([n, p]) => [p, n])));
