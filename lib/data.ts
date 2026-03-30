// ─── Types ───────────────────────────────────────────────────────────────────

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: "Websites" | "Web Apps";
  technologies: string[];
  url: string;
  featured: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string; // ISO date string YYYY-MM-DD
  readTime: string;
  image: string;
}

export interface Experience {
  role: string;
  company: string;
  type: string;
  period: string;
}

export interface Skill {
  name: string;
  icon: string; // lucide icon name
}

// ─── Personal Info ───────────────────────────────────────────────────────────

export const personalInfo = {
  name: "Jenelyn Inoc",
  role: "IT Student",
  greeting: "Hey, I'm Jenelyn 👋",
  bio: "A passionate IT student dedicated to building websites, web applications, and creative digital solutions that are not only highly functional but also visually captivating.",
  aboutBio: [
    "Hi there, I'm Jenelyn. I'm an IT student passionate about developing modern web applications that deliver seamless user experiences.",
    "I specialize in front-end development, creating responsive and accessible interfaces using the latest web technologies. My focus is on performance, clean code, and intuitive design.",
    "When I'm not coding, you can find me exploring new frameworks, contributing to open-source projects, or learning about UI/UX design principles.",
  ],
  location: "Philippines",
  email: "jenelyn.inoc@email.com",
  phone: "+63 912 345 6789",
  social: {
    linkedin: "https://linkedin.com/in/jenelyn-inoc",
    github: "https://github.com/jenelyn-inoc",
    twitter: "https://twitter.com/jenelyn_inoc",
    facebook: "https://facebook.com/jenelyn.inoc",
  },
};

// ─── Skills ──────────────────────────────────────────────────────────────────

export const skills: Skill[] = [
  { name: "React", icon: "Code2" },
  { name: "Next.js", icon: "Globe" },
  { name: "TypeScript", icon: "FileCode" },
  { name: "Tailwind CSS", icon: "Palette" },
  { name: "Node.js", icon: "Server" },
  { name: "Git", icon: "GitBranch" },
  { name: "Figma", icon: "Figma" },
  { name: "JavaScript", icon: "Braces" },
  { name: "HTML/CSS", icon: "Layout" },
  { name: "Python", icon: "Terminal" },
];

// ─── Experience ──────────────────────────────────────────────────────────────

export const experiences: Experience[] = [
  {
    role: "Frontend Developer Intern",
    company: "Tech Solutions Inc.",
    type: "Remote",
    period: "Jan 2025 – Present",
  },
  {
    role: "Freelance Web Developer",
    company: "Self-Employed",
    type: "Freelance",
    period: "Jun 2024 – Dec 2024",
  },
  {
    role: "Web Design Volunteer",
    company: "Community Org",
    type: "Volunteer",
    period: "Mar 2024 – May 2024",
  },
];

// ─── Projects ────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: "ecommerce-platform",
    title: "E-Commerce Platform",
    description:
      "A full-featured online shopping platform with product listings, cart management, and secure checkout. Built with modern design patterns and responsive layouts.",
    image: "/projects/ecommerce.jpg",
    category: "Web Apps",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe"],
    url: "#",
    featured: true,
  },
  {
    id: "portfolio-website",
    title: "Creative Portfolio",
    description:
      "A sleek and modern portfolio website for a graphic designer featuring smooth animations, a project gallery, and contact integration.",
    image: "/projects/portfolio.jpg",
    category: "Websites",
    technologies: ["React", "Framer Motion", "CSS Modules"],
    url: "#",
    featured: true,
  },
  {
    id: "task-manager",
    title: "Task Manager App",
    description:
      "A productivity web application that helps teams organize tasks, set deadlines, and track progress with an intuitive drag-and-drop interface.",
    image: "/projects/taskmanager.jpg",
    category: "Web Apps",
    technologies: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
    url: "#",
    featured: true,
  },
  {
    id: "restaurant-site",
    title: "Restaurant Landing Page",
    description:
      "An elegant restaurant website with online menu, reservation system, and location details. Designed to attract and convert visitors into diners.",
    image: "/projects/restaurant.jpg",
    category: "Websites",
    technologies: ["HTML", "CSS", "JavaScript"],
    url: "#",
    featured: false,
  },
  {
    id: "blog-platform",
    title: "Blog Platform",
    description:
      "A content management platform for bloggers with markdown editing, category management, and SEO-friendly URLs.",
    image: "/projects/blog.jpg",
    category: "Web Apps",
    technologies: ["Next.js", "MDX", "Tailwind CSS"],
    url: "#",
    featured: false,
  },
  {
    id: "fitness-tracker",
    title: "Fitness Tracker Dashboard",
    description:
      "A health and fitness dashboard that visualizes workout data, tracks nutrition goals, and provides personalized recommendations.",
    image: "/projects/fitness.jpg",
    category: "Web Apps",
    technologies: ["React", "Chart.js", "Node.js", "MongoDB"],
    url: "#",
    featured: false,
  },
];

// ─── Blog Posts ──────────────────────────────────────────────────────────────

export const blogPosts: BlogPost[] = [
  {
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js 15",
    excerpt:
      "Learn the fundamentals of Next.js and how to build modern, server-rendered React applications with the App Router.",
    content: `Next.js has revolutionized the way we build React applications. With the introduction of the App Router, server components, and streaming, building performant web apps has never been easier.

## Why Next.js?

Next.js provides a robust framework for building production-ready React applications. It offers:

- **Server-Side Rendering (SSR)** for better SEO and initial load performance
- **Static Site Generation (SSG)** for blazing-fast static pages
- **API Routes** for building full-stack applications
- **File-based Routing** using the App Router for intuitive page creation

## Getting Started

To create a new Next.js project, run:

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

This sets up a fully configured project with TypeScript, ESLint, and Tailwind CSS out of the box.

## Server Components

One of the most powerful features of Next.js is React Server Components. By default, all components in the App Router are server components, which means they render on the server and send only the HTML to the client.

## Conclusion

Next.js continues to push the boundaries of web development. Whether you're building a personal blog or an enterprise application, it provides the tools and patterns to do it efficiently.`,
    category: "Tech",
    date: "2025-03-15",
    readTime: "5 min read",
    image: "/blog/nextjs.jpg",
  },
  {
    slug: "mastering-tailwind-css",
    title: "Mastering Tailwind CSS for Modern UIs",
    excerpt:
      "Discover how to leverage Tailwind CSS utility classes to build beautiful, responsive interfaces faster than ever.",
    content: `Tailwind CSS has changed the way developers approach styling. Instead of writing custom CSS, you compose designs using utility classes directly in your markup.

## The Utility-First Approach

Traditional CSS frameworks give you pre-built components. Tailwind gives you low-level utility classes that let you build completely custom designs without ever leaving your HTML.

## Key Concepts

### Responsive Design
Tailwind makes responsive design intuitive with breakpoint prefixes:
- \`sm:\` — 640px and up
- \`md:\` — 768px and up
- \`lg:\` — 1024px and up

### Dark Mode
With Tailwind's dark mode support, you can add \`dark:\` prefixes to any utility class to create stunning dark themes effortlessly.

### Custom Themes
Tailwind v4 introduces CSS-first configuration, making theming more natural with CSS custom properties.

## Best Practices

1. Use consistent spacing and sizing scales
2. Leverage component extraction for repeated patterns
3. Customize your theme to match your brand
4. Use the JIT compiler for optimal performance

## Conclusion

Tailwind CSS empowers developers to build pixel-perfect interfaces with unprecedented speed. Master it, and you'll never look back.`,
    category: "Tech",
    date: "2025-03-10",
    readTime: "4 min read",
    image: "/blog/tailwind.jpg",
  },
  {
    slug: "ui-ux-design-principles",
    title: "Essential UI/UX Design Principles",
    excerpt:
      "Understanding the core principles of UI/UX design that make digital products intuitive, accessible, and delightful.",
    content: `Good design is invisible — users should be able to accomplish their goals without thinking about the interface. Here are the principles that guide great UI/UX design.

## Core Principles

### 1. Hierarchy
Visual hierarchy guides users' eyes to the most important elements first. Use size, color, contrast, and spacing to establish clear information hierarchy.

### 2. Consistency
Consistent design patterns reduce cognitive load. Keep buttons, colors, typography, and interactions uniform throughout your application.

### 3. Feedback
Every user action should have a visible response. Whether it's a hover effect, loading state, or success message, feedback reassures users that their actions had an effect.

### 4. Accessibility
Design for everyone. Use sufficient color contrast, provide alt text for images, ensure keyboard navigation works, and follow WCAG guidelines.

## Typography

Typography is the foundation of good UI design:
- Limit yourself to 2-3 font families
- Establish a clear type scale
- Ensure adequate line height for readability

## Conclusion

Great design is about empathy. Understanding your users' needs and removing friction from their experience is what separates good products from great ones.`,
    category: "Design",
    date: "2025-02-28",
    readTime: "6 min read",
    image: "/blog/uiux.jpg",
  },
  {
    slug: "react-hooks-deep-dive",
    title: "React Hooks: A Deep Dive",
    excerpt:
      "Explore React Hooks beyond useState and useEffect — learn custom hooks, performance optimizations, and patterns.",
    content: `React Hooks transformed how we write components. Let's go beyond the basics and explore advanced patterns.

## Beyond the Basics

### useState with Complex State
When state becomes complex, consider using useReducer instead of multiple useState calls:

\`\`\`typescript
const [state, dispatch] = useReducer(reducer, initialState);
\`\`\`

### Custom Hooks
Extract reusable logic into custom hooks:

\`\`\`typescript
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}
\`\`\`

### Performance Hooks
- **useMemo** — Memoize expensive computations
- **useCallback** — Memoize function references
- **useTransition** — Mark state updates as non-urgent

## Conclusion

Hooks are the backbone of modern React. Understanding them deeply unlocks the ability to write cleaner, more maintainable code.`,
    category: "Tech",
    date: "2025-02-20",
    readTime: "7 min read",
    image: "/blog/react.jpg",
  },
  {
    slug: "freelancing-as-student",
    title: "Freelancing as a Student Developer",
    excerpt:
      "Tips and lessons learned from balancing freelance web development work with academic studies.",
    content: `Freelancing while studying is challenging but incredibly rewarding. Here's what I've learned along the way.

## Getting Started

### Build Your Portfolio First
Before seeking clients, build 3-5 solid projects that showcase your skills. Your portfolio is your resume in the freelance world.

### Choose Your Niche
Don't try to be everything to everyone. Specializing in a specific area (e.g., landing pages, web apps, or e-commerce) helps you stand out.

## Managing Time

### Set Boundaries
Clearly define your working hours and communicate them to clients. As a student, your academic schedule comes first.

### Use Tools
- **Notion** for project management
- **Toggl** for time tracking
- **Google Calendar** for scheduling

## Pricing

Start with project-based pricing rather than hourly rates. It's simpler and clients appreciate knowing the total cost upfront.

## Conclusion

Freelancing teaches you skills that go beyond code: communication, project management, and business acumen. Start small, deliver quality, and your reputation will grow.`,
    category: "Career",
    date: "2025-01-15",
    readTime: "5 min read",
    image: "/blog/freelancing.jpg",
  },
  {
    slug: "web-accessibility-guide",
    title: "A Practical Guide to Web Accessibility",
    excerpt:
      "Making the web inclusive: practical steps every developer should take to build accessible websites.",
    content: `Web accessibility isn't optional — it's a fundamental responsibility of every web developer. Here's how to get started.

## Why Accessibility Matters

Over 1 billion people worldwide have some form of disability. Accessible websites ensure that everyone can use your product, regardless of their abilities.

## Quick Wins

### Semantic HTML
Use the right HTML elements for their intended purpose:
- \`<nav>\` for navigation
- \`<main>\` for primary content
- \`<button>\` for interactive elements (not \`<div>\`)

### Alt Text
Every meaningful image should have descriptive alt text. Decorative images should use \`alt=""\`.

### Color Contrast
Ensure a minimum contrast ratio of 4.5:1 for normal text and 3:1 for large text.

### Keyboard Navigation
All interactive elements should be reachable and operable via keyboard. Test by navigating your site using only the Tab key.

## Testing Tools

- **Lighthouse** — Built into Chrome DevTools
- **axe DevTools** — Browser extension for accessibility auditing
- **Screen readers** — Test with NVDA (Windows) or VoiceOver (macOS)

## Conclusion

Accessibility is not a feature — it's a quality standard. Small improvements can make a huge difference in someone's ability to use your website.`,
    category: "Tech",
    date: "2025-01-05",
    readTime: "6 min read",
    image: "/blog/accessibility.jpg",
  },
];

// ─── Helper functions ────────────────────────────────────────────────────────

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter(
    (post) => post.category.toLowerCase() === category.toLowerCase()
  );
}

export function getBlogPostsByDate(year?: string, month?: string): BlogPost[] {
  return blogPosts.filter((post) => {
    const postDate = new Date(post.date);
    if (year && postDate.getFullYear().toString() !== year) return false;
    if (month && (postDate.getMonth() + 1).toString().padStart(2, "0") !== month)
      return false;
    return true;
  });
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getAllCategories(): string[] {
  const categories = new Set(blogPosts.map((post) => post.category));
  return Array.from(categories);
}

export function getAllBlogDates(): { year: string; months: string[] }[] {
  const dateMap = new Map<string, Set<string>>();
  blogPosts.forEach((post) => {
    const d = new Date(post.date);
    const year = d.getFullYear().toString();
    const month = (d.getMonth() + 1).toString().padStart(2, "0");
    if (!dateMap.has(year)) dateMap.set(year, new Set());
    dateMap.get(year)!.add(month);
  });
  return Array.from(dateMap.entries())
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([year, months]) => ({
      year,
      months: Array.from(months).sort(),
    }));
}
