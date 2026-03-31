import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Award,
  BookOpenText,
  Brain,
  Calculator,
  Eye,
  FlaskConical,
  Globe,
  GraduationCap,
  Landmark,
  Medal,
  MessageCircle,
  MonitorPlay,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
};

export type HeroAction = {
  href: string;
  label: string;
  icon?: LucideIcon;
  variant?: "default" | "secondary" | "outline";
};

export type Metric = {
  label: string;
  value: string;
  detail?: string;
};

export type IconCard = {
  title: string;
  description: string;
  icon: LucideIcon;
  eyebrow?: string;
};

export type MediaCard = {
  title: string;
  description: string;
  image: string;
  label?: string;
  meta?: string;
  cta?: string;
  price?: string;
  href?: string;
  external?: boolean;
  ctaLabel?: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  result: string;
};

export type Tutor = {
  name: string;
  role: string;
  rating: string;
  reviews: string;
  bio: string;
  image: string;
  badge?: string;
  href?: string;
  external?: boolean;
  ctaLabel?: string;
};

export type Article = {
  title: string;
  category: string;
  description: string;
  image: string;
  author: string;
  readTime: string;
  href?: string;
  external?: boolean;
  ctaLabel?: string;
};

export type ContactItem = {
  title: string;
  lines: string[];
  icon: LucideIcon;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const siteConfig = {
  name: "PTTI Tuition",
  shortName: "PTTI",
  description:
    "A responsive PTTI microsite for tuition services in Malaysia, built with Next.js, shadcn/ui, Lucide React, and Doppler-backed local runtime scripts.",
  baseUrl: "https://www.ptti.my",
  contactEmail: "hello@ptti.edu.my",
  supportEmail: "support@ptti.edu.my",
  phone: "+60 3-1234 5678",
  whatsapp: "+60 19-987 6543",
  whatsappUrl: "https://wa.me/60199876543",
  newsCoverageUrl: "https://www.ptti.my/pages/news-coverage",
  location:
    "Level 15, Menara PTTI, Jalan Kerinchi, Bangsar South, 59200 Kuala Lumpur",
  logoUrl:
    "https://cdn.store-assets.com/s/897413/f/8248207.jpeg?width=350&format=webp",
} as const;

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/courses", label: "Courses" },
  { href: "/our-tutors", label: "Our Tutors" },
  { href: "/success-stories", label: "Success Stories" },
  { href: "/blog-news", label: "Blog" },
  { href: "/contact-us", label: "Contact" },
];

export const heroActions = {
  primary: {
    href: "/courses",
    label: "Get Started Now",
    icon: ArrowRight,
  },
  secondary: {
    href: "/success-stories",
    label: "Watch Free Lesson",
    icon: MonitorPlay,
    variant: "secondary" as const,
  },
};

export const homeMetrics: Metric[] = [
  { label: "Improvement Rate", value: "94%", detail: "Measured across recent cohorts" },
  { label: "Students Guided", value: "50,000+", detail: "Across Malaysia and beyond" },
  { label: "Tutor Satisfaction", value: "4.9/5", detail: "From 5,000+ reviews" },
];

export const homeBenefits: IconCard[] = [
  {
    title: "Interactive Classes",
    description:
      "Live online and physical classes designed to keep Form 1 to Form 5 students engaged, supported, and exam-ready.",
    icon: MonitorPlay,
  },
  {
    title: "Expert Tutors",
    description:
      "Learn from household-name educators and subject matter specialists trusted by students across Malaysia.",
    icon: GraduationCap,
  },
  {
    title: "Exclusive Notes",
    description:
      "Structured modules, exam drills, and revision frameworks tailored to SPM, PT3, and IGCSE success.",
    icon: BookOpenText,
  },
];

export const featuredCourses: MediaCard[] = [
  {
    title: "Advanced Physics Mastery",
    description:
      "A flagship SPM Physics programme with weekly live coaching, proven exam tactics, and tutor-led review clinics.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAPLOtnFos8vypSMD22Brq9q7eti0PoW3q_WvDAVbLiq12v4riB8NGv9BTEqCZjAymMTC6rbKVxbs3Kx5FwISAgvDhmjtTJxqpU7OQxVyPO53wq5Q6FR2Em8WA2u2q_wMK7tXeI1mOYNLQtLWKWDGfoldjOmWdh9o7gVyTt4J6BrNMa3aDmCK7jcnPhJwfEnvHeFg1C1i1W-9ruQVRHG55oQ4atZziuv7WkXIJByw4vZ4MMCLfWWjVM95aviWmxpIh-zBCNVI1USss",
    label: "Best Seller",
    price: "RM 150/month",
    href: "/contact-us",
    ctaLabel: "Ask About This Course",
  },
  {
    title: "Additional Mathematics",
    description:
      "Build confidence in algebra, calculus, and problem solving with step-by-step guidance and topical clinics.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCpmlEzBzgAeSLGCxzOtK0IH4FflyG_iS-vRqEtTi0Ui7GCzaFjm1PmJWDo_odbtiKMz6iZfCILoSJ7Ba1EecezYSZouCyNjNwEXcK2FAevjdUGpSkEYX7aCwCpVj-IZAETH11U4L4f4JZ99panEWMZiGxR8_MMCH19jQelk1nao5JlsX8zBSOOIiZld_8XuCKJHopgkn4sazZcDs9MipUaHD5qtii_Qmr00CFfbG2YZ4rJG6HeOeYwPWp_Am9dFhw5FsKzQVOeJsI",
    label: "High Demand",
    price: "RM 120/month",
    href: "/contact-us",
    ctaLabel: "Ask About This Course",
  },
  {
    title: "Biology Core Principles",
    description:
      "Visual concept explainers, memory systems, and high-yield notes for students aiming for consistent A grades.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCUed4UuB5EcorPAp0tKEFdmQeaQJaSyYro24PCcqMuZCaZAhGXn9EOKAhRDuNVEapqbSeYYlAVdbuJ72CXayZoL8rxJW2rubkGkAJAeTzVQvfd2QP0DIC1o9blfFAudtExUapxIZHTpNRCBk4e2bQq4yFnidZgUstB2cFYP77dlNclXtt4L62CLyGByhLVwzMqibbJcexlSeyYwQWW1TkC6QHwkGRC_Cu0KeLHUm4Qrnw25Es-FA2M2VUvTtJcz8W9hmd5oz1xUMM",
    label: "New Intake",
    price: "RM 120/month",
    href: "/contact-us",
    ctaLabel: "Ask About This Course",
  },
];

export const homeTestimonials: Testimonial[] = [
  {
    name: "Aina Farhana",
    role: "Form 5 SPM Candidate",
    quote:
      "PTTI transformed my fear of Physics into my favorite subject. I moved from a D to an A+ in just six months.",
    result: "Physics A+",
  },
  {
    name: "Julian Tan",
    role: "IGCSE Student",
    quote:
      "The online workshops and intensive coaching were game changers. 9A* felt possible because the support never stopped.",
    result: "9A*",
  },
  {
    name: "Sarah Wilkinson",
    role: "Scholarship Recipient",
    quote:
      "The mentoring and exam strategy sessions gave me the confidence to earn straight As and secure a full scholarship.",
    result: "Straight As",
  },
];

export const aboutMetrics: Metric[] = [
  { label: "Students Reached", value: "250k+" },
  { label: "Improvement Rate", value: "95%" },
  { label: "Expert Tutors", value: "100+" },
  { label: "Years of Impact", value: "10+" },
];

export const aboutPillars: IconCard[] = [
  {
    title: "Our Mission",
    description:
      "To revolutionize the learning experience by making quality education engaging, simple, and effective through innovative teaching methods and technology.",
    icon: Rocket,
  },
  {
    title: "Our Vision",
    description:
      "To be Malaysia's most trusted tuition partner for ambitious students seeking expert guidance and measurable academic growth.",
    icon: Eye,
  },
  {
    title: "Our Values",
    description:
      "We lead with accessibility, mentorship, high standards, and a commitment to helping every student unlock their best work.",
    icon: ShieldCheck,
  },
];

export const impactCards: IconCard[] = [
  {
    title: "Results-Driven Teaching",
    description:
      "Every class is structured around clarity, retention, and exam performance rather than passive content delivery.",
    icon: TrendingUp,
    eyebrow: "Impact",
  },
  {
    title: "Technology-Backed Learning",
    description:
      "Students benefit from digital tools, recorded sessions, revision systems, and continuous support beyond the classroom.",
    icon: Sparkles,
    eyebrow: "Innovation",
  },
  {
    title: "Malaysia-First Curriculum Expertise",
    description:
      "From PT3 foundations to SPM mastery, our programmes stay aligned with the local exam landscape students actually face.",
    icon: Landmark,
    eyebrow: "Focus",
  },
];

export const courseFilters = [
  "All Subjects",
  "Science Stream",
  "Art Stream",
  "Lower Secondary",
  "IGCSE",
];

export const courseCatalog: MediaCard[] = [
  {
    title: "SPM Physics Intensive",
    description:
      "Full syllabus coverage, weekly live sessions, exam workshops, and high-yield tutor notes.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAPLOtnFos8vypSMD22Brq9q7eti0PoW3q_WvDAVbLiq12v4riB8NGv9BTEqCZjAymMTC6rbKVxbs3Kx5FwISAgvDhmjtTJxqpU7OQxVyPO53wq5Q6FR2Em8WA2u2q_wMK7tXeI1mOYNLQtLWKWDGfoldjOmWdh9o7gVyTt4J6BrNMa3aDmCK7jcnPhJwfEnvHeFg1C1i1W-9ruQVRHG55oQ4atZziuv7WkXIJByw4vZ4MMCLfWWjVM95aviWmxpIh-zBCNVI1USss",
    label: "Best Seller",
    price: "RM 150/month",
    href: "/contact-us",
    ctaLabel: "Ask About This Course",
  },
  {
    title: "Chemistry Precision Lab",
    description:
      "Understand formulas, experiment logic, and model answers through guided practice and tutor walkthroughs.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCvHArR2yvjp1Rc8CyZpEz1xzKYWJLd2gAtr8dBk4wSSZbfzHH34KJaAw55CIUH9flA_U6CcPmhPSVA564-bFQX0ADgtM9UieUjgw-2MNZ8xfIGtGLwvvmPNq4yAIcKh5QUTQ87X3-1uYWfp_KR7rVvD1E5JBznh2gHqyeSOvv0uhtWd0CB4wmqoIR9BGzro-CtE9G9ojDXSBt9Jsuwxfpnc2K_99WxRB8I0sw1m1npgEx1sZBz0G0GdwAsSHWXX8BBUx_AtcL7NF0",
    price: "RM 140/month",
    href: "/contact-us",
    ctaLabel: "Ask About This Course",
  },
  {
    title: "Biology Score Booster",
    description:
      "Memorisation frameworks, topical drills, and visual concept maps for stronger long-form answers.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCUed4UuB5EcorPAp0tKEFdmQeaQJaSyYro24PCcqMuZCaZAhGXn9EOKAhRDuNVEapqbSeYYlAVdbuJ72CXayZoL8rxJW2rubkGkAJAeTzVQvfd2QP0DIC1o9blfFAudtExUapxIZHTpNRCBk4e2bQq4yFnidZgUstB2cFYP77dlNclXtt4L62CLyGByhLVwzMqibbJcexlSeyYwQWW1TkC6QHwkGRC_Cu0KeLHUm4Qrnw25Es-FA2M2VUvTtJcz8W9hmd5oz1xUMM",
    price: "RM 130/month",
    href: "/contact-us",
    ctaLabel: "Ask About This Course",
  },
  {
    title: "Add Maths Accelerator",
    description:
      "A focused programme for students who need stronger foundations before pushing into advanced scoring patterns.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCpmlEzBzgAeSLGCxzOtK0IH4FflyG_iS-vRqEtTi0Ui7GCzaFjm1PmJWDo_odbtiKMz6iZfCILoSJ7Ba1EecezYSZouCyNjNwEXcK2FAevjdUGpSkEYX7aCwCpVj-IZAETH11U4L4f4JZ99panEWMZiGxR8_MMCH19jQelk1nao5JlsX8zBSOOIiZld_8XuCKJHopgkn4sazZcDs9MipUaHD5qtii_Qmr00CFfbG2YZ4rJG6HeOeYwPWp_Am9dFhw5FsKzQVOeJsI",
    price: "RM 120/month",
    href: "/contact-us",
    ctaLabel: "Ask About This Course",
  },
  {
    title: "Bahasa Melayu Writing Lab",
    description:
      "Sharpen essay structure, vocabulary, and exam technique through guided marking and feedback cycles.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA_TPep9j5NCrfbakOZkzxDdWBrZr1aRZ2qmoZuliTmZRBB8WGd8ffwUVMJWUyfKAt_GQAlXbHp2VZL3QSTC7yEOBBLnzWgbcDa6_psHqtKrDO1CptjF6Z3zTfDy739gHCxIauaxAdNNd9x56pntTOlzxhEQmcjMP6PTEghUG8ETCsGhp2atjGD_UvrAlyoCtXjisGPqzTNqGwfVWr20M_PIy5Tpxv08dWxkrWzknGl5F9ZbZpIgpCBc1c9Fe1qGgkVv6LxksO3bNg",
    price: "RM 110/month",
    href: "/contact-us",
    ctaLabel: "Ask About This Course",
  },
  {
    title: "Form 1-3 Foundation Track",
    description:
      "Build the study habits and subject confidence students need before entering the critical upper-secondary years.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDzq4iiw6YTYx4CrUXlqb7-HeXs8DlLcktRHZYucuUXQYiQxZ883zYo0DlgFrTILKz0_mfHKct5J_2jdgUve2--seCd4xgcTlZ-BtyzxILO9SHQ30W341diFCVBwnv_BM_q1awdh8fCYleGOh1SUNZuh01bp48v07aTJTbGwm0lVQCP4HovnPWNLQEGGWF115ZMX8fI13xaIKPjWlOmGl0nnVWsS-EE26aufJVF91I4DNcrRVaCqtdtLkaPJYdMG85tAy37HVDZ2BE",
    price: "RM 99/month",
    href: "/contact-us",
    ctaLabel: "Ask About This Course",
  },
];

export const blogCategories = [
  "All News",
  "Exam Tips",
  "Educational",
  "Company News",
  "Student Success",
];

export const blogArticles: Article[] = [
  {
    title: "Top 10 SPM Biology Tips for 2024 Candidates",
    category: "Exam Tips",
    description:
      "Master answering techniques, revision pacing, and structured note-taking for Biology paper confidence.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA_TPep9j5NCrfbakOZkzxDdWBrZr1aRZ2qmoZuliTmZRBB8WGd8ffwUVMJWUyfKAt_GQAlXbHp2VZL3QSTC7yEOBBLnzWgbcDa6_psHqtKrDO1CptjF6Z3zTfDy739gHCxIauaxAdNNd9x56pntTOlzxhEQmcjMP6PTEghUG8ETCsGhp2atjGD_UvrAlyoCtXjisGPqzTNqGwfVWr20M_PIy5Tpxv08dWxkrWzknGl5F9ZbZpIgpCBc1c9Fe1qGgkVv6LxksO3bNg",
    author: "Dr. Sarah Ahmad",
    readTime: "5 min read",
    href: siteConfig.newsCoverageUrl,
    external: true,
    ctaLabel: "Open News Coverage",
  },
  {
    title: "How to Manage Study Stress Effectively",
    category: "Educational",
    description:
      "A practical guide to balancing revision intensity with rest, routine, and emotional resilience.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBPWYoZ7r-nFYmitcyIZo6iLtyL5bf3szfzmf0ZSHpD3i49jgqlvhH-S4vBgz93HMj-BSEq_iT34lmb0WxBj-RF6f7gnrD4AfS1VuMjUKIhIJlcOHemAHBfy6aNnNbt7ndyIaBCypX6w9sTmegR8VOyB7j4f3mA607MvKZsbSMJVCFfVbrV2_6GAzlHOz6xI8cfxS5HgNKFP1mnZsbLOW2mwhZ39iFFgsSqSGGuZ74_mlJca5o_0xFhTYAjq0db0w9NxwLQlyVCcGI",
    author: "PTTI Editorial",
    readTime: "4 min read",
    href: siteConfig.newsCoverageUrl,
    external: true,
    ctaLabel: "Open News Coverage",
  },
  {
    title: "PTTI Opens New Center in Johor Bahru",
    category: "Company News",
    description:
      "Our latest learning hub extends access to in-person support for southern region students and families.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDwqRqWYcTEyrpNYowzfXtXOOhvfBTaba0Uq2cHXAcIUqFDd02Knal5pzXfi8KBWd8trXWobQLqQAkteMDRsJmCA2Hj-Gn7Ipc96EN5AvHxH6LibMqLj8ApW-fFrMq680ek9Vu0i29kk7NwzvrFlLqYZGQ8OxK0046v3X3EBM0_EwGjztYkLe8TBlGOeKyhbmv3p05po2pUr6bIFZyQXEqnp5rbVN4ZMM32q_OuD_wejkFe4tU6Lj1tBqgJ8Z44k1llukWE0iBBLRc",
    author: "PTTI Team",
    readTime: "3 min read",
    href: siteConfig.newsCoverageUrl,
    external: true,
    ctaLabel: "Open News Coverage",
  },
  {
    title: "The STEM Advantage: Why It Matters Now",
    category: "Educational",
    description:
      "Why strong STEM fundamentals continue to unlock scholarship and university opportunities for Malaysian students.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCvHArR2yvjp1Rc8CyZpEz1xzKYWJLd2gAtr8dBk4wSSZbfzHH34KJaAw55CIUH9flA_U6CcPmhPSVA564-bFQX0ADgtM9UieUjgw-2MNZ8xfIGtGLwvvmPNq4yAIcKh5QUTQ87X3-1uYWfp_KR7rVvD1E5JBznh2gHqyeSOvv0uhtWd0CB4wmqoIR9BGzro-CtE9G9ojDXSBt9Jsuwxfpnc2K_99WxRB8I0sw1m1npgEx1sZBz0G0GdwAsSHWXX8BBUx_AtcL7NF0",
    author: "Cikgu Berg",
    readTime: "6 min read",
    href: siteConfig.newsCoverageUrl,
    external: true,
    ctaLabel: "Open News Coverage",
  },
  {
    title: "Common Mistakes in SPM Mathematics",
    category: "Exam Tips",
    description:
      "Catch the most costly reasoning mistakes before the exam with examples from recent student scripts.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCpmlEzBzgAeSLGCxzOtK0IH4FflyG_iS-vRqEtTi0Ui7GCzaFjm1PmJWDo_odbtiKMz6iZfCILoSJ7Ba1EecezYSZouCyNjNwEXcK2FAevjdUGpSkEYX7aCwCpVj-IZAETH11U4L4f4JZ99panEWMZiGxR8_MMCH19jQelk1nao5JlsX8zBSOOIiZld_8XuCKJHopgkn4sazZcDs9MipUaHD5qtii_Qmr00CFfbG2YZ4rJG6HeOeYwPWp_Am9dFhw5FsKzQVOeJsI",
    author: "Cikgu Sya",
    readTime: "5 min read",
    href: siteConfig.newsCoverageUrl,
    external: true,
    ctaLabel: "Open News Coverage",
  },
  {
    title: "Introducing the PTTI Student App",
    category: "Company News",
    description:
      "A closer look at the mobile-first revision experience our students can now access between classes.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDzq4iiw6YTYx4CrUXlqb7-HeXs8DlLcktRHZYucuUXQYiQxZ883zYo0DlgFrTILKz0_mfHKct5J_2jdgUve2--seCd4xgcTlZ-BtyzxILO9SHQ30W341diFCVBwnv_BM_q1awdh8fCYleGOh1SUNZuh01bp48v07aTJTbGwm0lVQCP4HovnPWNLQEGGWF115ZMX8fI13xaIKPjWlOmGl0nnVWsS-EE26aufJVF91I4DNcrRVaCqtdtLkaPJYdMG85tAy37HVDZ2BE",
    author: "PTTI Product Team",
    readTime: "4 min read",
    href: siteConfig.newsCoverageUrl,
    external: true,
    ctaLabel: "Open News Coverage",
  },
];

export const tutorFilters = [
  "All Subjects",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Languages",
];

export const tutors: Tutor[] = [
  {
    name: "Cikgu Fana",
    role: "Pengasas PTTI",
    rating: "5.0",
    reviews: "120+ reviews",
    bio: "Over 10 years of experience building high-impact teaching systems that simplify hard concepts for ambitious students.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCkZEJcEHj-j7NMLRjj9BuQGjToKU6KLc884dItLv39AWDKi-fJVJB5H1oNAn33JM6s-Jxogkc-jVG2wZLcQ6HlEXuKv_b2tZvsI4ZoJfitVMQ1VjG8rGVC7JZ7J8RfblrLkrO6KRIrXDa1cPi3MR_xiqfnIjCW5ulYepWaZAfIdsxm3eLoyCoa-jhb4WcU_-gtOkHTMFgM-2aHWLCOetgZtayA2LCdlBTvMeEjPWlEqmFvxha4A4t3KMD1X8H0DZ9P83RWjwoq6QI",
    badge: "Top Rated",
    href: "/contact-us",
    ctaLabel: "Ask About This Tutor",
  },
  {
    name: "Cikgu Berg",
    role: "Guru Pakar Fizik SPM",
    rating: "4.8",
    reviews: "98 reviews",
    bio: "Known for turning abstract formulas into memorable, exam-ready mental models.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCO5Gf0S-xFyOKF0tNalhylVxTE9836B5vO2speaSmz08Y2qfJsseOE8g-rZIzoNDJB1Q4rn3ZkoeJbJDianVLFyFbjvDv_tnr5c6tCtZBdLILDz0G3UJ-zrVok-EfnS-ZBdXTdu-mY57KMNy6GwKS535euxdDv-B4aOqNPPKOUEHfr8VYGDkw4DrHzBo1aWikIy60F2qSzQTYtCgOSzWOU97SZ2Z_m_2QUEMc6LSSDjKtVuvVu7Qr4mbJZ-Z0tVkjHMu0okgyAfx8",
    href: "/contact-us",
    ctaLabel: "Ask About This Tutor",
  },
  {
    name: "Cikgu Aiman",
    role: "Pengajar Teknik Fizik/Sains",
    rating: "5.0",
    reviews: "210+ reviews",
    bio: "Strong on visual explanations and fast revision methods that help students connect theory with marks.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBiwcIpzWzCwFX3XQSXsxn8UGDrzxcsnZDWIm3a0YgOzZJjLC2z1fokA-I28fwrZfxsyIkcwjSahvOWVtsXypqfzOGuqVqWucFnd6a6WlA20hpNSkiWOR4gmBMVXocovy1pOpwWxNcL_D6DUvCYEx-lT9MXqo0daCkk2RvTDSI7E4bRbo3h7KmTHs1col82KpHIkxf_Db12Nx9QDGK6NEJh6KVV0nvna_E2-g5fXY3oeK2xUXdJa5hwHPSl7ldbqJ6fnMCquTU4f-c",
    href: "/contact-us",
    ctaLabel: "Ask About This Tutor",
  },
  {
    name: "Cikgu Amir",
    role: "Guru Kimia SPM",
    rating: "4.7",
    reviews: "45 reviews",
    bio: "Former research fellow focused on making chemical reactions intuitive and easy to remember.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDEiK1EhC_EQNaWFgpDV9SFKh9rjaTkCVPZxQRVjrWUI3ofXmD5OsJj1piRaJ6CHGpBKItLN87n3S4_QrquqKByH8RDwqrYMrqmf0flj65G_i-JFsQZUhIm6QmqELUiH5cnHv9pib_C-vldXVw9e9eeiP2g1KxDm_ckm5m3C6kcM4XNQ9dx0yP1m6NrWxry10y3t8E15tyO55r_t8kyv8Y9-f0aIeoZM_0Dz_eIV8p3tMJ956zkghwQVe55ZxYWL_3W7OshQ4zFLOE",
    badge: "New",
    href: "/contact-us",
    ctaLabel: "Ask About This Tutor",
  },
  {
    name: "Cikgu Faiz",
    role: "Guru Kimia SPM",
    rating: "5.0",
    reviews: "156 reviews",
    bio: "A highly interactive tutor whose examples and stories make even dense content easier to retain.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAAkXFoXyNdIt3ilNuTZ9hc4ePEOuRALU55n3zOJnCm7t0Zs2e9ZCKppZqhBOmaGUorvrZF9gZfxJcTK0vZffaANtrmMmjcjwllFmmG15hxIJ4uMvoNRM7123NeWMikOcZOuS-7AHFTBnjwn6qWDTCOiiaCH7B3BiNsDTRGs045o8uf6ngmeqrXZO9nzlQEvTYoI0xdECDYxUZ7B__wYJedMSZWWbm7p57Q0eSOaVH0ele0QC_AXX0PnpU3UdKtz44bh0tEaWUd9_w",
    href: "/contact-us",
    ctaLabel: "Ask About This Tutor",
  },
  {
    name: "Cikgu Sya",
    role: "Guru Matematik dan AddMath",
    rating: "5.0",
    reviews: "180+ reviews",
    bio: "Specialises in helping students rebuild fundamentals before accelerating toward top-score techniques.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBnX8dN_o1mzk1_vupW4eMrUNuLC0voNPqoy8lC5jybbPiROr6bp70My1qV9ARqjbVC3DXq0Xj3beLYbHfUP0JRT1G0AwmWL8zAQFG1FWrnY9-9xkr6-GBLl-BmN-JP89MkJgTdmOco2nPrsEeai_8nYfMSw-bj2zUDj2zyd4V0PZpHHgP95R8I4DXCKshzAvIS8KCgDPTaPoIoz76367g3lTuJVDQpHezi8hVBLai78XOSv_I9-CiD0s9RMa7RmMOb8k7uYttX4Iw",
    href: "/contact-us",
    ctaLabel: "Ask About This Tutor",
  },
  {
    name: "Cikgu Fatimah",
    role: "Guru Matematik",
    rating: "4.7",
    reviews: "72 reviews",
    bio: "Structured, methodical, and focused on giving students a repeatable process under exam pressure.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAhKe1JiKLrVB-8ZbZ0NAEHPz7RBUYo7odUfJ04Ay9kkKJWfIIxEvZzbThNLzbx5AmOqr9531qplWpfTZGwmk0dqY8KL8YpeCngHcntvu6ElbfLAaBHItK6ElfiwwOKgmDTXVfwjIXJ3KSDcSqv5YftEO9z9Vj--J_MP7DftJR839VyxWHnnGTFKv-IuMI56_IxFera33tu_q4OYRaiCToIlO5blyPRjVz-QtbCcbPCbIoT-vZ2aYWJfHo6W2zdNwuAvFvAu_JMniQ",
    href: "/contact-us",
    ctaLabel: "Ask About This Tutor",
  },
  {
    name: "Dr Noordin Darus",
    role: "Penceramah & Pengajar Jemputan",
    rating: "5.0",
    reviews: "134 reviews",
    bio: "A respected guest educator known for bringing advanced thinking and real-world context into class sessions.",
    image: "https://cdn.nona.my/2024/01/DSC_0040-scaled.jpg",
    href: "/contact-us",
    ctaLabel: "Ask About This Tutor",
  },
];

export const tutorTestimonials: Testimonial[] = [
  {
    name: "Nur Iman",
    role: "SPM Student",
    quote:
      "My tutor explained Add Maths in a way that finally made sense. I went from barely passing to confidently solving full papers.",
    result: "From C to A",
  },
  {
    name: "Hakim Roslan",
    role: "Form 4 Student",
    quote:
      "The classes never felt generic. Every session felt tailored to what I needed to improve next.",
    result: "2x score jump",
  },
  {
    name: "Alyssa Lim",
    role: "IGCSE Candidate",
    quote:
      "I loved that I could revisit recorded lessons, ask questions anytime, and still get feedback quickly.",
    result: "Top 5% result",
  },
];

export const successCategories: IconCard[] = [
  { title: "A+ Squad", description: "Top scoring transformations", icon: Star },
  { title: "Top Scorers", description: "Consistent exam excellence", icon: Award },
  { title: "Math Pros", description: "Confidence in numbers", icon: Calculator },
  { title: "Science Stars", description: "Physics, Chemistry, Biology", icon: FlaskConical },
  { title: "Elite Group", description: "Scholarships and distinctions", icon: Medal },
];

export const successStories: Testimonial[] = [
  {
    name: "Aina Farhana",
    role: "SPM Form 5 Achievement",
    quote:
      "PTTI transformed my fear of Physics into my favorite subject. From a D to an A+ in just six months during my SPM year.",
    result: "Physics A+ / Maths A",
  },
  {
    name: "Julian Tan",
    role: "IGCSE Global Ranker",
    quote:
      "The online workshops and intensive coaching for Form 4 and 5 subjects were game changers. 9A* happened because of the support.",
    result: "9A* Achievement",
  },
  {
    name: "Sarah Wilkinson",
    role: "Scholarship Recipient",
    quote:
      "After excelling in my Form 5 trials with PTTI, I secured a full university scholarship through the mentorship program.",
    result: "Straight As / Scholarship",
  },
];

export const successHighlights: IconCard[] = [
  {
    title: "Personalised Assessment",
    description:
      "Diagnostic reviews identify the true learning gaps before tutors build a custom recovery plan.",
    icon: Brain,
  },
  {
    title: "Always-On Support",
    description:
      "Students get structured follow-up, revision support, and direct access to tutors outside scheduled class hours.",
    icon: MessageCircle,
  },
  {
    title: "Exam-Focused Modules",
    description:
      "PTTI materials are shaped by current paper trends, common traps, and the scoring patterns that matter most.",
    icon: Trophy,
  },
];

export const contactItems: ContactItem[] = [
  {
    title: "Headquarters",
    lines: [
      "Level 15, Menara PTTI, Jalan Kerinchi,",
      "Bangsar South, 59200 Kuala Lumpur",
    ],
    icon: Landmark,
  },
  {
    title: "Phone & WhatsApp",
    lines: ["+60 3-1234 5678 (General)", "+60 19-987 6543 (WhatsApp)"],
    icon: MessageCircle,
  },
  {
    title: "Email",
    lines: ["hello@ptti.edu.my", "support@ptti.edu.my"],
    icon: ArrowRight,
  },
];

export const socialLinks: SocialLink[] = [
  { label: "Website", href: siteConfig.baseUrl, icon: Globe },
  {
    label: "Instagram",
    href: "https://instagram.com/pttionline?utm_medium=copy_link",
    icon: Sparkles,
  },
  { label: "WhatsApp", href: siteConfig.whatsappUrl, icon: MessageCircle },
  { label: "Student App", href: `${siteConfig.baseUrl}/pages/download-ptti-app-free`, icon: Users },
];

export const footerColumns = [
  {
    title: "Quick Links",
    links: [
      { label: "About PTTI", href: "/about-us" },
      { label: "Online Classes", href: "/courses" },
      { label: "Success Stories", href: "/success-stories" },
      { label: "Blog & News", href: "/blog-news" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/contact-us" },
      { label: "Our Tutors", href: "/our-tutors" },
      { label: "WhatsApp Enquiry", href: siteConfig.whatsappUrl },
      { label: "Email Support", href: `mailto:${siteConfig.supportEmail}` },
    ],
  },
];

export const pageImages = {
  homeHero:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAAOJtanYyKlhgL0BHP4gvRQDHFhvOkpYn-N-WuQJXcnBG3e720VQIqTNBVTmjwtEvv627ql-vrgtSxQ7YuD6S6qVYv7xv_xNpby2iPYr5YaPsQPweZhOePBr9JahkYRNkaK5qT3VBpupWgBZaf_l5dh_W6279v-2OZ_3josOGjH0cgxvSvkG8tRCBgvVLZiDqqEXRpN32uJSAI3MzunOWFVIqYlTWUSmsnM6WdZxX-eCDeWVSYIu0nZeoi7HoAaXRmwR-ooArDKHk",
  aboutHero:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBvfuyYeemgddv13QGq5-a_KIe1-SMtFeL_iompZWc9s7N8A6BDjD_rF97GgPMJ3Ri-58UwKeBRpBPhDT4m7W3bN1ZrG4gQePERerMSBgkg8MiatfbUWT8k3jiTYmsaa5GRC6roDD4M6tzfhZOhFIpGvcGa4kJFjpWgg_ESC0QfHHpqUsnYNQMN-kpaXLz2bJ7XB0HWR4yyLrtFE9ddESJMpR6SDOm_l_VLdgWLxHXIRniInx5PO_qsMefhtn2ViG-4x30R7scs8WU",
  aboutStory:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBAZyEZauMJGiXyc13x69yLJYvcspfMVDqsJ_BApqjWdNtrLEKdosJGiQKs_sOJv7uN-urMYZNu34qITvMx5bqGX3XCsjmfjaem3hbYiL9Nta5U21GSq53gYGlU4K7I_MDf1YpJyb8kYqbN1lSaZMHvjXwQ6dA_62ND7QadoA2hwILObS7pzJKNWgHChjmtKqSbRMCCM8FXMwpqqtIPCUt4K3MVuH3WG7UB5rUBYkWJMusRcHiscEwWZK9ZrCfBuXcxdpHLaEa38hc",
  blogHero:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDzq4iiw6YTYx4CrUXlqb7-HeXs8DlLcktRHZYucuUXQYiQxZ883zYo0DlgFrTILKz0_mfHKct5J_2jdgUve2--seCd4xgcTlZ-BtyzxILO9SHQ30W341diFCVBwnv_BM_q1awdh8fCYleGOh1SUNZuh01bp48v07aTJTbGwm0lVQCP4HovnPWNLQEGGWF115ZMX8fI13xaIKPjWlOmGl0nnVWsS-EE26aufJVF91I4DNcrRVaCqtdtLkaPJYdMG85tAy37HVDZ2BE",
  contactHero:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuA_UBuHMa1Ohdcuqq9GYrPT_8Nv8R9-jHHkVHyR0ShZdjtvXTFwG2u0BSqp_xmCfvjcczgqM_Cp-HK2bG6SGZHJo-yxK8rt1QzzpV3fKx9PEd2O_9V-4vtxo7mbheuXqh5bCI3lELnBblv4j2t2hrzA3y7fVoryQLfCq0Y4EDQEK5yDRcyKKw_K-HNlhKyiKNIjcEmhbR8eeR7RJd6TAJ36KtNG00S_5nVe4zuHxFXzIfnIN6X_KI_SeHGPAHH4WggeTQwIwpFZzAI",
  contactMap:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDtPZ5ZNLT2QmnqPwPoF7wYxWyIJwVTLsE2kYxfVeeZ2b_tmlBFrYPbTf7HKDXCe2J-LTdh7Ht-PURkTCIyWLgcjuPWzu8-tNSXHJ_oIAfJXBBC66PgRxKRhhg4kehk7aa9P3THfexqIK2hx0WP8sn3yJ9jHO7IqS7w7PvlM-W3oskss5PmkGrAI4w-Ge1RY9Fq_77LIAWB9sqNVeR6sgomEoR_OeZuxrmDYSWosxMol8JTxneyX44M4uTyf766ozMAtlHm25Xjhtw",
  successHero:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDwqRqWYcTEyrpNYowzfXtXOOhvfBTaba0Uq2cHXAcIUqFDd02Knal5pzXfi8KBWd8trXWobQLqQAkteMDRsJmCA2Hj-Gn7Ipc96EN5AvHxH6LibMqLj8ApW-fFrMq680ek9Vu0i29kk7NwzvrFlLqYZGQ8OxK0046v3X3EBM0_EwGjztYkLe8TBlGOeKyhbmv3p05po2pUr6bIFZyQXEqnp5rbVN4ZMM32q_OuD_wejkFe4tU6Lj1tBqgJ8Z44k1llukWE0iBBLRc",
  successCaseStudy:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCpmlEzBzgAeSLGCxzOtK0IH4FflyG_iS-vRqEtTi0Ui7GCzaFjm1PmJWDo_odbtiKMz6iZfCILoSJ7Ba1EecezYSZouCyNjNwEXcK2FAevjdUGpSkEYX7aCwCpVj-IZAETH11U4L4f4JZ99panEWMZiGxR8_MMCH19jQelk1nao5JlsX8zBSOOIiZld_8XuCKJHopgkn4sazZcDs9MipUaHD5qtii_Qmr00CFfbG2YZ4rJG6HeOeYwPWp_Am9dFhw5FsKzQVOeJsI",
} as const;
