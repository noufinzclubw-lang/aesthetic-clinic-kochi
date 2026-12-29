import { clinic } from "@/config/clinic";
import { place } from "@/lib/site";
const n = clinic.name, e = clinic.email;
export type Legal = { slug: string; title: string; desc: string; intro: string; sections: [string, string[]][] };
export const legal: Record<string, Legal> = {
  privacy: { slug: "/privacy-policy", title: "Privacy policy", desc: `How ${n} in ${place} collects, uses and protects the details you share through this website, and how to ask for them to be deleted.`,
    intro: `This policy explains what ${n} does with the personal details you give us through this website. We ask only for what we need to reply to you.`,
    sections: [
      ["What we collect", ["When you send an enquiry, we collect your name, mobile number, the concern you choose and, if you add them, your email address, treatment of interest, preferred time and message.", "Please do not send medical reports, photographs or identity documents through the website. We will ask for health information in person, where it can be recorded properly."]],
      ["Why we use it", ["We use your details to call or message you about your enquiry and to arrange an appointment. We do this with your consent, which you give by ticking the box on the form.", "We do not sell your details or use them for unrelated marketing."]],
      ["Who can see it", ["Your enquiry is delivered to the clinic by an email service acting on our behalf, and is read by our front-desk and clinical staff. If you choose to continue on WhatsApp, that conversation is also covered by WhatsApp's own terms."]],
      ["Cookies and analytics", ["Analytics and advertising tools load only if you accept them in the cookie notice. If you decline, the site works in the same way. Your choice is saved in your browser and you can clear it at any time in your browser settings."]],
      ["How long we keep it", ["Enquiries that do not lead to an appointment are deleted within 12 months. Patient records are kept for as long as medical rules in India require."]],
      ["Your choices", [`Under India's Digital Personal Data Protection Act, 2023, you can ask to see, correct or erase your details, or withdraw your consent. Write to ${e}. If you are not satisfied with our reply, you may approach the Data Protection Board of India.`]],
    ] },
  terms: { slug: "/terms", title: "Terms and conditions", desc: `The terms for using the ${n} website and requesting an appointment at our clinic in ${place}.`,
    intro: `These terms cover your use of this website and the appointment requests you make through it. By using the site, you agree to them.`,
    sections: [
      ["Appointment requests", ["Sending a form is a request, not a confirmed booking. An appointment is confirmed only when our team has contacted you and agreed a time."]],
      ["Changes and cancellations", ["Please let us know at least 24 hours ahead if you cannot come. If we need to move your appointment, we will contact you on the number you gave us."]],
      ["Fees", ["Any fee or price range on this site is a guide. The amount you pay is the one in your written plan. Fees for sessions already completed are not refundable. Ask us about unused sessions in a course before you pay for it."]],
      ["Using this website", ["You may read, share and print these pages for personal use. Please do not copy the text, images or logo for business use without written permission, or try to disrupt the site."]],
      ["Links to other sites", ["We link to services such as maps and WhatsApp for your convenience. We do not control them and are not responsible for their content."]],
      ["Governing law", [`These terms follow the laws of India. Disputes are subject to the courts in ${clinic.address.district}, ${clinic.address.state}.`]],
    ] },
  disclaimer: { slug: "/medical-disclaimer", title: "Medical disclaimer", desc: `What the information on the ${n} website can and cannot do, and when to speak to a doctor in person.`,
    intro: "The information on this website is general. It is not a diagnosis, a prescription or a substitute for seeing a qualified doctor.",
    sections: [
      ["Your situation is individual", ["Skin and hair concerns that look alike can have different causes. A treatment that suits one person may not suit another, so please do not start, stop or change any treatment because of something you read here."]],
      ["Results vary", ["We do not promise results. Session numbers, recovery times and outcomes described on this site are typical ranges, and yours may differ. Any patient images are shown with written consent and illustrate one person's experience only."]],
      ["Risks and consent", ["Every procedure has possible side effects. They will be explained to you before treatment, and you will be asked to sign a consent form. Tell us about your medicines, allergies, pregnancy, past procedures and any tendency to form raised scars."]],
      ["Emergencies", ["This website and its contact form are not monitored for emergencies. If you have trouble breathing, a spreading rash, severe pain or swelling, call 112 or go to the nearest hospital."]],
      ["Keeping content current", ["We aim to review medical pages regularly, but knowledge changes. The review date is shown on each medical page. If you notice something out of date, please tell us."]],
    ] },
};
