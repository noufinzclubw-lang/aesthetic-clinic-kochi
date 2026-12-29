import { clinic } from "@/config/clinic";
import { inr, place, sundayText, streetLines, type QA } from "@/lib/site";

const city = clinic.address.city;
const fee = clinic.consultationFee === null
  ? "The consultation fee will be confirmed here by the clinic before launch. Please ask when you book, so you know the amount in advance."
  : `A consultation costs ${inr(clinic.consultationFee)}. You will know the amount before you book.`;

export const faqGroups: { title: string; items: QA[] }[] = [
  { title: "Treatments", items: [
    { q: `What treatments do you offer in ${city}?`, a: `At our clinic in ${place}, we offer PRP, GFC and mesotherapy for hair fall and thinning, microneedling and chemical peels for scars, texture and uneven tone, and laser hair reduction for unwanted hair. Each one is planned after a one-to-one consultation. If none of them is right for you, we will say so and suggest what to do next.` },
    { q: "What is the difference between PRP and GFC?", a: "Both start with a small sample of your own blood. PRP concentrates the platelets and injects them into the scalp. GFC is processed further, so that mainly the growth factors released by those platelets are used. Neither is better for everyone. Your clinician will look at your type of hair loss, health and budget before suggesting one." },
    { q: "How many laser hair reduction sessions will I need?", a: "Most people are advised to plan for around six to eight sessions, spaced four to eight weeks apart. Hair grows in cycles, and laser only affects hairs in their growing phase, so one visit is never enough. Facial hair and hormonal conditions such as PCOS often need more sessions, with maintenance visits later." },
    { q: "Does microneedling help with acne scars?", a: "Microneedling may help soften shallow, rolling and some boxcar acne scars, because it prompts the skin to make new collagen. Deep, narrow scars usually respond less and may need another method. Change is gradual, often over three to six sessions, and it varies from person to person. Active acne should be settled before you start." },
  ] },
  { title: "Safety and suitability", items: [
    { q: "Is laser safe for Indian skin tones?", a: "It can be, when the right wavelength and settings are used by a trained person. Darker skin holds more pigment, so it can absorb laser energy meant for the hair, which raises the risk of burns or dark marks. Ask for a skin assessment and a test patch first, and tell us about any recent sun exposure." },
    { q: "Is there downtime after a chemical peel?", a: "It depends on the strength. After a light peel, most people have mild redness or dryness and return to work the same or next day. A medium peel can cause visible flaking for around five to seven days. Avoid picking the skin, use a plain moisturiser, and wear sunscreen every day, even when it is cloudy." },
    { q: "Do you treat men?", a: "Yes. Men often visit us for hair fall, acne scars and beard-line laser. The treatments are the same, but the plan can differ, because beard hair is denser, shaving can irritate the skin, and male-pattern hair loss follows its own course. You can read more on our page for men, or simply book a consultation." },
    { q: "Can I have treatment while pregnant or breastfeeding?", a: "Please tell us first, even if you are only trying to conceive. Many cosmetic treatments, including laser, some peels and injections into the scalp, are usually postponed, mainly because there is little safety research. Speak to your own doctor as well. We can still advise on gentle home care and plan treatment for later." },
  ] },
  { title: "Visiting us", items: [
    { q: "How much does a consultation cost?", a: `${fee} Treatment is priced separately. After we have looked at your skin or scalp, you get a written plan with the number of sessions suggested and the cost of each, so you can take it home and decide without any pressure on the day.` },
    { q: "Where is the clinic, and which metro station is nearest?", a: `We are ${streetLines.length ? `at ${streetLines.join(", ")}, ` : ""}in ${place}, ${clinic.address.state} ${clinic.address.pin}. The nearest Kochi Metro station is ${clinic.nearestMetro}. The Contact page has our address, opening hours and directions. If you are coming by car, message us before you leave and we will tell you about parking near the building.` },
    { q: "Are you open on Sundays?", a: `${sundayText} Appointments fill up faster at weekends, so please book a few days ahead if you can. Hours may change on public holidays such as Onam and Vishu. We suggest confirming your time by phone or message before you travel, especially if you are coming from outside ${city}.` },
    { q: "How do I book or change an appointment?", a: "Use the booking form on this website and choose a day and a rough time. It is a request, not a confirmed slot: we will call or message you to agree the exact time. To change or cancel, contact the clinic directly, ideally a day before, so that someone else can use the appointment." },
  ] },
];
export const allFaqs = faqGroups.flatMap((g) => g.items);
export const homeFaqs = [1, 2, 4, 8, 11].map((i) => allFaqs[i]);
