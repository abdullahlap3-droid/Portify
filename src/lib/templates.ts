export type TemplateCategory = "Developer" | "Designer" | "Freelancer" | "Student" | "Photographer" | "Other";
export type ColorScheme = "Light" | "Dark" | "Colorful";

export type Template = {
  slug: string;
  name: string;
  creator: string;
  creatorName: string;
  category: TemplateCategory;
  colorScheme: ColorScheme;
  description: string;
  longDescription: string;
  rating: string;
  reviews: number;
  uses: number;
  free: boolean;
  price: number;
  popular: boolean;
  verified: boolean;
  colors: string[];
  previewImage?: string;
  previewImages?: string[];
  source?: "built-in" | "uploaded";
  tags: string[];
  features: { name: string; description: string }[];
  sections: { name: string; description: string; premium?: boolean }[];
  changelog: { version: string; date: string; text: string }[];
};

const featureSet = [
  { name: "Animated hero", description: "Smooth entrance motion and polished scroll states." },
  { name: "Responsive layout", description: "Designed for desktop, tablet, and phone screens." },
  { name: "Project showcase", description: "Flexible cards for links, media, and case studies." },
  { name: "Contact-ready", description: "Built-in social links and hiring call to action." }
];

const sections = [
  { name: "Hero", description: "Name, role, photo, intro, and call to action." },
  { name: "Projects", description: "Featured work with links and technology tags." },
  { name: "Skills", description: "Skill pills and language highlights." },
  { name: "Contact", description: "Email, WhatsApp, and professional networks." }
];

export const templates: Template[] = [
  {
    slug: "northstar",
    name: "Northstar",
    creator: "ayesha.dev",
    creatorName: "Ayesha Khan",
    category: "Developer",
    colorScheme: "Light",
    description: "A crisp developer portfolio with project cards, skills, and a strong intro.",
    longDescription: "Northstar is built for engineers who want a sharp first impression. It balances a clear intro with dense project details, lightweight animation, and sections that disappear cleanly when you do not need them.",
    rating: "4.9",
    reviews: 42,
    uses: 1204,
    free: true,
    price: 0,
    popular: true,
    verified: true,
    colors: ["#111827", "#6366f1", "#e0f2fe"],
    tags: ["Animated", "Mobile-first", "Minimal", "Developer"],
    features: featureSet,
    sections,
    changelog: [{ version: "1.2", date: "May 2026", text: "Improved project card spacing and mobile header." }]
  },
  {
    slug: "studio-grid",
    name: "Studio Grid",
    creator: "bilal.design",
    creatorName: "Bilal Ahmed",
    category: "Designer",
    colorScheme: "Colorful",
    description: "A visual-first layout for designers, freelancers, and case studies.",
    longDescription: "Studio Grid gives creative work more room to breathe with bold thumbnails, compact biography blocks, and a flexible masonry-inspired project area.",
    rating: "4.8",
    reviews: 32,
    uses: 980,
    free: true,
    price: 0,
    popular: false,
    verified: true,
    colors: ["#0f172a", "#10b981", "#f8fafc"],
    tags: ["Case Studies", "Colorful", "Portfolio", "Creator"],
    features: featureSet,
    sections,
    changelog: [{ version: "1.1", date: "Apr 2026", text: "Added wider gallery preview and creator strip." }]
  },
  {
    slug: "scholar",
    name: "Scholar",
    creator: "sana.codes",
    creatorName: "Sana Malik",
    category: "Student",
    colorScheme: "Light",
    description: "Clean academic sections for students, research, awards, and writing.",
    longDescription: "Scholar is tuned for students, researchers, and early-career professionals who need education, publications, certifications, and projects to feel equally important.",
    rating: "4.7",
    reviews: 21,
    uses: 642,
    free: true,
    price: 0,
    popular: false,
    verified: false,
    colors: ["#1f2937", "#f59e0b", "#fff7ed"],
    tags: ["Academic", "Minimal", "Resume", "Student"],
    features: featureSet,
    sections,
    changelog: [{ version: "1.0", date: "Mar 2026", text: "Initial release." }]
  },
  {
    slug: "lenscraft",
    name: "Lenscraft",
    creator: "hamza.photo",
    creatorName: "Hamza Noor",
    category: "Photographer",
    colorScheme: "Dark",
    description: "Editorial image-led portfolio for photographers and creators.",
    longDescription: "Lenscraft uses a dramatic gallery-forward composition for photography, visual art, and personal brands that need large media without feeling heavy.",
    rating: "4.8",
    reviews: 28,
    uses: 536,
    free: false,
    price: 1200,
    popular: false,
    verified: true,
    colors: ["#18181b", "#ef4444", "#f4f4f5"],
    tags: ["Dark Mode", "Gallery", "Editorial", "Photography"],
    features: featureSet,
    sections: [...sections, { name: "Gallery", description: "Full-width visual grid for image-led work.", premium: true }],
    changelog: [{ version: "1.4", date: "May 2026", text: "Added improved gallery thumbnails." }]
  },
  {
    slug: "freelance-pro",
    name: "Freelance Pro",
    creator: "omar.work",
    creatorName: "Omar Farooq",
    category: "Freelancer",
    colorScheme: "Light",
    description: "Service packages, testimonials, and conversion-focused contact blocks.",
    longDescription: "Freelance Pro is built for consultants and service providers who want portfolio proof, quick credibility, and a strong path to enquiry.",
    rating: "4.6",
    reviews: 18,
    uses: 422,
    free: true,
    price: 0,
    popular: false,
    verified: false,
    colors: ["#0f172a", "#3b82f6", "#eff6ff"],
    tags: ["Services", "Testimonials", "Clean", "Freelancer"],
    features: featureSet,
    sections,
    changelog: [{ version: "1.0", date: "Feb 2026", text: "Initial release." }]
  },
  {
    slug: "boldfolio",
    name: "Boldfolio",
    creator: "nida.ui",
    creatorName: "Nida Shah",
    category: "Other",
    colorScheme: "Colorful",
    description: "A vibrant portfolio for multidisciplinary makers and community builders.",
    longDescription: "Boldfolio mixes compact narrative, playful cards, and flexible sections for people whose work spans design, writing, speaking, and projects.",
    rating: "4.5",
    reviews: 15,
    uses: 390,
    free: false,
    price: 900,
    popular: false,
    verified: true,
    colors: ["#1f2937", "#ec4899", "#fdf2f8"],
    tags: ["Bold", "Interactive", "Colorful", "Personal Brand"],
    features: featureSet,
    sections,
    changelog: [{ version: "1.0", date: "Jan 2026", text: "Initial release." }]
  }
];

export function getTemplate(slug: string) {
  return templates.find((template) => template.slug === slug);
}

export const categories = ["All", "Developer", "Designer", "Freelancer", "Student", "Photographer", "Other"] as const;
