// Centralized project data.
// `github` / `liveDemo` are left empty until real URLs exist — the
// Projects section hides those buttons automatically when a value is falsy.
export const PROJECTS = [
  {
    id: "bakery",
    title: "Interactive Bakery Website",
    type: "Web Application",
    description:
      "A responsive bakery website with a modern UI, smooth navigation, and an inviting browsing experience across devices.",
    technologies: ["React", "HTML", "CSS", "JavaScript"],
    github: "",
    liveDemo: "",
    icon: "Croissant",
    accent: "from-amber-400 to-orange-500",
  },
  {
    id: "pharmacy",
    title: "Pharmacy Management System",
    type: "Desktop Application",
    description:
      "A desktop application for managing pharmacy inventory and medicine records, built to keep stock data organized and accessible.",
    technologies: ["C#", "SQL Server"],
    github: "",
    liveDemo: "",
    icon: "Pill",
    accent: "from-emerald-400 to-teal-500",
  },
  {
    id: "game",
    title: "2D Action Game",
    type: "Game Development",
    description:
      "A 2D action game featuring character movement and core gameplay mechanics, built as an exploration into game development.",
    technologies: ["Unity", "C#"],
    github: "",
    liveDemo: "",
    icon: "Swords",
    accent: "from-sky-400 to-blue-600",
  },
];
