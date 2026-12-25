// Centralized project data.
// `github` / `liveDemo` render as buttons when present; `image` renders as the
// card preview and falls back to the icon tile when absent.
export const PROJECTS = [
  {
    id: "flatstock",
    title: "Flatstock — Production Board",
    type: "Front-End Application",
    description:
      "A Kanban board for a screen-printing shop. Drag and drop is written by hand with pointer events (no dnd library) and works with mouse and touch; cards move between stages, reorder, and every change is undoable. Includes search and composed label/owner/due filters, keyboard shortcuts, IndexedDB persistence, and JSON import/export.",
    technologies: ["React", "TypeScript", "Vite", "Pointer Events", "IndexedDB", "CSS"],
    github: "https://github.com/HussienMohamed48/flatstock",
    liveDemo: "https://flatstock-pi.vercel.app",
    image: "/preview-flatstock.png",
    icon: "Columns3",
    accent: "from-stone-400 to-amber-600",
  },
  {
    id: "ledger",
    title: "Ledger — Revenue Analytics Dashboard",
    type: "Front-End Application",
    description:
      "A subscription analytics dashboard built in React and TypeScript: daily MRR trend, revenue movement across new, expansion and churn, plan/region/date filters that drive every number, and a searchable, sortable account book. Charts are hand-written SVG, with light and dark themes and full keyboard support.",
    technologies: ["React", "TypeScript", "Vite", "SVG", "CSS"],
    github: "https://github.com/HussienMohamed48/ledger-revenue-dashboard",
    liveDemo: "https://ledger-dashboard-xi.vercel.app",
    image: "/preview-ledger.png",
    icon: "TrendingUp",
    accent: "from-orange-400 to-rose-500",
  },
  {
    id: "bakery",
    title: "Interactive Bakery Website",
    type: "Web Application",
    description:
      "A responsive Arabic (RTL) bakery storefront with a mobile-first layout, product filtering, a cart with live totals, and regex-based form validation.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/HussienMohamed48/bakery-landing-page",
    liveDemo: "https://hussien-bakery.surge.sh",
    image: "/preview-bakery.jpg",
    icon: "Croissant",
    accent: "from-amber-400 to-orange-500",
  },
  {
    id: "pharmacy",
    title: "Pharmacy Management System",
    type: "Full-Stack Web Application",
    description:
      "A pharmacy management system covering inventory, prescriptions and orders, with role-based access for customers, pharmacists and doctors. The linked demo runs the interface on in-browser data.",
    technologies: ["ASP.NET", "C#", "SQL Server"],
    github: "https://github.com/HussienMohamed48/pharmacy-management-system",
    liveDemo: "https://hussien-pharmacy.surge.sh",
    image: "/preview-pharmacy.jpg",
    icon: "Pill",
    accent: "from-emerald-400 to-teal-500",
  },
  {
    id: "ecommerce-api",
    title: "E-Commerce REST API",
    type: "Back-End REST API",
    description:
      "A RESTful API for an e-commerce platform on a layered ASP.NET Core Web API architecture, with JWT authentication, EF Core code-first migrations, pagination, filtering and Swagger-documented endpoints.",
    technologies: ["ASP.NET Core", "EF Core", "SQL Server"],
    github: "",
    liveDemo: "",
    image: "",
    icon: "Server",
    accent: "from-violet-400 to-purple-600",
  },
  {
    id: "phone-repair",
    title: "Phone Repair Landing Page",
    type: "Landing Page",
    description:
      "An Arabic (RTL) landing page for a phone repair shop in Giza: repair pricing, turnaround and warranty, plus a booking path.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/HussienMohamed48/phone-repair-landing-page",
    liveDemo: "https://hussien-phone-repair.surge.sh",
    image: "/preview-phone-repair.jpg",
    icon: "Smartphone",
    accent: "from-sky-400 to-blue-600",
  },
  {
    id: "gym",
    title: "Gym Landing Page — Fit Zone 2",
    type: "Landing Page",
    description:
      "A dark-themed Arabic (RTL) landing page for a gym in Giza: programs, trainers, class timetable and pricing, with a WhatsApp call to action.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/HussienMohamed48/gym-landing-page",
    liveDemo: "https://fitzone2.surge.sh",
    image: "/preview-gym.jpg",
    icon: "Dumbbell",
    accent: "from-lime-400 to-green-600",
  },
  {
    id: "game",
    title: "2D Action Game",
    type: "Game Development",
    description:
      "A 2D action game written in C++ without a game engine: state-driven enemy AI, projectile systems, hand-rolled physics and collision detection, and multi-level progression.",
    technologies: ["C++"],
    github: "",
    liveDemo: "",
    image: "",
    icon: "Swords",
    accent: "from-sky-400 to-blue-600",
  },
];
