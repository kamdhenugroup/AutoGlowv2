/**
 * Search titles and descriptions, kept to lengths Google shows in full (titles up to 60 characters,
 * descriptions 110 to 160). They only affect search results and browser tabs, never the page itself.
 *
 * The CMS has the last word: `was` is the title the CMS held when this copy was written. Once an editor
 * changes that title in the CMS, the CMS title and description are used instead.
 */
export type SeoCopy = {was: string; title: string; description: string}

export const SEO_COPY: Record<string, SeoCopy> = {
  '/': {
    was: 'AutoGlow | Luxury Car Detailing, PPF & Ceramic Coating — Ahmedabad, Kochi & UAE',
    title: 'Car PPF, Ceramic Coating & Detailing Ahmedabad | AutoGlow',
    description: 'Paint protection film, ceramic and graphene coating, car wrapping, tinting and detailing at AutoGlow studios in Ahmedabad and Kochi. Book a free inspection.',
  },
  '/services': {
    was: 'Car Protection & Detailing Services | AutoGlow',
    title: 'Car Protection & Detailing Services | AutoGlow',
    description: 'All AutoGlow services: PPF, ceramic and graphene coating, window tint, car wrapping, paint correction, detailing, denting and rim repair in Ahmedabad and Kochi.',
  },
  '/about': {
    was: 'About AutoGlow | A Kamdhenu Group Company',
    title: 'About AutoGlow | A Kamdhenu Group Company',
    description: "Born from the Kamdhenu Group's decades of automotive excellence, AutoGlow engineers vehicle protection with the GlanzPro line across India and the UAE.",
  },
  '/brands': {
    was: 'Brands We Serve | AutoGlow',
    title: 'Car Brands We Protect and Detail | AutoGlow',
    description: "Trusted by owners of the world's finest automotive marques for paint protection, coating and detailing in Ahmedabad, Kochi and the UAE.",
  },
  '/locations': {
    was: 'AutoGlow Studios — Ahmedabad, Kochi, Dubai & Abu Dhabi',
    title: 'AutoGlow Studios in Ahmedabad, Kochi & the UAE',
    description: 'Find your nearest AutoGlow protection studio. Addresses, hours, directions and direct WhatsApp lines for our studios in India and the UAE.',
  },
  '/book-inspection': {
    was: 'Book a Vehicle Inspection | AutoGlow Ahmedabad & Kochi',
    title: 'Book a Free Car Inspection | AutoGlow Ahmedabad & Kochi',
    description: 'Book a car inspection at your nearest AutoGlow studio in Ahmedabad or Kochi. Call, WhatsApp or send the form. Open every day, 10:00 to 19:00.',
  },
  '/articles': {
    was: 'Articles & Insights | AutoGlow',
    title: 'PPF, Ceramic Coating & Car Care Guides | AutoGlow',
    description: 'Straight answers on PPF cost, ceramic coating, car wash damage, hard water spots and leather care, written by the AutoGlow team for Indian conditions.',
  },
  '/services/window-tint': {
    was: 'Car Window Tinting in Ahmedabad & Kochi | AutoGlow',
    title: 'Car Window Tinting in Ahmedabad & Kochi | AutoGlow',
    description: 'Premium car window tinting in Ahmedabad and Kochi for heat rejection, UV protection and privacy. Engineered for clarity and comfort on Indian roads.',
  },
  '/services/paint-protection-film': {
    was: 'Paint Protection Film (PPF) in Ahmedabad & Kochi | AutoGlow',
    title: 'Car PPF in Ahmedabad & Kochi | Paint Protection Film',
    description: 'GlanzPro paint protection film (PPF) for cars in Ahmedabad and Kochi. Invisible, self-healing film against stone chips and scratches. Free inspection.',
  },
  '/services/vehicle-wrapping': {
    was: 'Vehicle Wrapping in Ahmedabad & Kochi | AutoGlow',
    title: 'Car Wrapping in Ahmedabad & Kochi | Car Wrap | AutoGlow',
    description: 'Car wrapping in Ahmedabad and Kochi. Change your car colour with precision-applied premium films in matte, gloss and custom textures. Free inspection.',
  },
  '/services/ceramic-coating': {
    was: 'Ceramic Coating in Ahmedabad & Kochi | AutoGlow',
    title: 'Car Ceramic Coating in Ahmedabad & Kochi | AutoGlow',
    description: 'Car ceramic coating in Ahmedabad and Kochi. A liquid-glass shield bonded to your paint for years of depth, gloss and water-repellent protection.',
  },
  '/services/detailing-and-polishing': {
    was: 'Detailing & Polishing in Ahmedabad & Kochi | AutoGlow',
    title: 'Car Detailing & Polishing Ahmedabad & Kochi | AutoGlow',
    description: 'Car detailing and polishing in Ahmedabad and Kochi. Meticulous, multi-stage care that returns every surface to showroom condition. Free inspection.',
  },
  '/services/denting-and-painting': {
    was: 'Denting & Painting in Ahmedabad & Kochi | AutoGlow',
    title: 'Car Denting & Painting in Ahmedabad & Kochi | AutoGlow',
    description: 'Car denting and painting in Ahmedabad and Kochi. Factory-grade repair, seamless blending and flawless colour matching, with clear prices per panel.',
  },
  '/services/rim-repair': {
    was: 'Rim Repair in Ahmedabad & Kochi | AutoGlow',
    title: 'Alloy Wheel & Rim Repair Ahmedabad & Kochi | AutoGlow',
    description: 'Alloy wheel and rim repair in Ahmedabad and Kochi. We remove kerb damage, corrosion and scuffs with professional repair and refinishing.',
  },
  '/services/leather-restoration': {
    was: 'Leather Restoration in Ahmedabad & Kochi | AutoGlow',
    title: 'Car Leather Seat Repair Ahmedabad & Kochi | AutoGlow',
    description: 'Car leather restoration in Ahmedabad and Kochi. Cracked, faded and worn leather seats and trim brought back to life by hand. Free inspection.',
  },
  '/services/car-modification': {
    was: 'Car Modification in Ahmedabad & Kochi | AutoGlow',
    title: 'Car Modification in Ahmedabad & Kochi | AutoGlow',
    description: 'Car modification in Ahmedabad and Kochi. Reshape the stance and rework the cabin, with every change built to look like it left the factory this way.',
  },
  '/articles/ceramic-coating-cost-ahmedabad-kochi': {
    was: 'Ceramic Coating Cost in Ahmedabad and Kochi: What Affects the Price?',
    title: 'Ceramic Coating Cost in Ahmedabad & Kochi | AutoGlow',
    description: 'What affects ceramic coating cost in Ahmedabad and Kochi? Understand coating types, paint correction, preparation, durability and how to compare quotations.',
  },
  '/articles/does-ppf-yellow-peel-self-heal-warranty': {
    was: 'Does PPF Yellow, Peel or Self-Heal? Warranty and Limitations Explained',
    title: 'Does PPF Yellow, Peel or Self-Heal? | AutoGlow',
    description: 'Does PPF yellow, peel or self-heal? Learn why film can discolour or lift, how self-healing works, its limits and what to check in a PPF warranty.',
  },
  '/articles/ppf-installation-time-process-aftercare': {
    was: 'How Long Does PPF Installation Take? Process, Handover and First-Month Care',
    title: 'How Long Does PPF Installation Take? | AutoGlow',
    description: 'How long does PPF installation take? See the stages, what affects the timeline, what to check at handover and how to care for your car in the first month.',
  },
  '/articles/when-to-install-ppf-on-new-car': {
    was: 'When Should You Install PPF on a New Car?',
    title: 'When Should You Install PPF on a New Car? | AutoGlow',
    description: "When should you install PPF on a new car? Learn how timing, paint inspection, dealer coatings and coverage choices affect protecting your new car's paint.",
  },
  '/articles/full-body-ppf-vs-front-end-ppf': {
    was: 'Full-Body PPF vs Front-End PPF: Which Is Right for Your Car?',
    title: 'Full-Body PPF vs Front-End PPF Compared | AutoGlow',
    description: 'Compare full-body PPF vs front-end PPF, understand coverage options and explore GlanzPro German-technology PPF with AutoGlow in Ahmedabad and Kochi.',
  },
  '/articles/ppf-cost-ahmedabad-kochi': {
    was: 'PPF Cost in Ahmedabad and Kochi: What Affects the Quote?',
    title: 'PPF Cost for Cars in Ahmedabad & Kochi | AutoGlow',
    description: 'What decides PPF cost for a car in Ahmedabad and Kochi: film quality, coverage, vehicle size and paint condition, plus what to check before you choose.',
  },
  '/articles/ceramic-coating-vs-ppf-which-protects-better-against-scratches': {
    was: 'Ceramic Coating vs PPF: Which Protects Better Against Scratches?',
    title: 'Ceramic Coating vs PPF for Scratch Protection | AutoGlow',
    description: 'Compare ceramic coating and Paint Protection Film (PPF) for scratch protection, maintenance, durability, and paint safety.',
  },
  '/articles/car-leather-restoration': {
    was: 'Car Leather Restoration: Can Damaged Leather Seats Be Restored?',
    title: 'Car Leather Seat Restoration: Can It Be Fixed? | AutoGlow',
    description: 'Car leather restoration can repair faded, cracked and worn seats without full replacement in many cases. See how it works and when it is the right choice.',
  },
  '/articles/ceramic-coating-for-cars': {
    was: "Ceramic Coating for Cars: What It Does, What It Doesn't, and Is It Worth It?",
    title: 'Ceramic Coating for Cars: Is It Worth It? | AutoGlow',
    description: "What ceramic coating for cars protects against, what it doesn't, how long it lasts, and whether it is worth it for Indian weather and roads.",
  },
  '/articles/hard-water-spots-car-paint': {
    was: 'Hard Water Spots on Car Paint: Safe Removal Guide',
    title: 'Hard Water Spots on Car Paint: Safe Removal | AutoGlow',
    description: 'Hard water spots can permanently damage your clear coat if ignored. Learn why they form, how to remove them safely and how to prevent them in India.',
  },
  '/articles/what-damages-car-paint-monsoon': {
    was: 'What Really Damages Car Paint During the Monsoon?',
    title: 'What Damages Car Paint in the Monsoon? | AutoGlow',
    description: "What really damages car paint in the Indian monsoon: how moisture, acidic dirt, hard water, humidity and poor washing affect your car's finish.",
  },
  '/articles/automatic-car-wash-damage': {
    was: 'Why Car Enthusiasts Avoid Automatic Car Washes | Are They Bad for Your Car?',
    title: 'Automatic Car Wash: Is It Bad for Your Car? | AutoGlow',
    description: 'Are automatic car washes bad for your car? See how they cause swirl marks and paint damage, and the safest way to wash your car instead.',
  },
  '/articles/ppf-vs-ceramic-coating': {
    was: 'Paint Protection Film (PPF) vs. Ceramic Coating: The Ultimate Guide',
    title: 'PPF vs Ceramic Coating: Which to Choose? | AutoGlow',
    description: 'PPF or ceramic coating? We compare the pros and cons of paint protection film and ceramic coating to help you pick the right protection for your car.',
  },
}

/** The title and description to publish for a page, given what the CMS holds. */
export function searchCopy(path: string, title?: string | null, description?: string | null) {
  const c = SEO_COPY[path]
  const untouched = !title || title.trim() === c?.was
  if (c && untouched) return {title: c.title, description: c.description}
  return {title: title ?? undefined, description: description ?? undefined}
}
