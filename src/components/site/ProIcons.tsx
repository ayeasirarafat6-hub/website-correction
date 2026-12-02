/** Crisp engineering-grade SVG icons replacing generic icon fonts on hero cards, services, Mission/Vision & Careers. */
export function ServiceSvg({ slug }: { slug: string }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  switch (slug) {
    case "mechanical":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2.2" />
          <path d="M12 9.8C12 6.2 14.4 3.5 16.5 4.2C18.5 4.9 16.8 9.2 14 10.7" />
          <path d="M14.2 12C17.8 12 20.5 14.4 19.8 16.5C19.1 18.5 14.8 16.8 13.3 14" />
          <path d="M12 14.2C12 17.8 9.6 20.5 7.5 19.8C5.5 19.1 7.2 14.8 10 13.3" />
          <path d="M9.8 12C6.2 12 3.5 9.6 4.2 7.5C4.9 5.5 9.2 7.2 10.7 10" />
        </svg>
      );
    case "electrical":
      return (
        <svg {...common}>
          <path d="M13 2L4.5 13H11.5L10.5 22L19.5 11H12.5L13 2Z" />
        </svg>
      );
    case "plumbing":
      return (
        <svg {...common}>
          <path d="M12 2.8C12 2.8 6 9.5 6 14.2A6 6 0 0 0 18 14.2C18 9.5 12 2.8 12 2.8Z" />
          <path d="M9.5 14.8A2.8 2.8 0 0 0 12.2 17.3" />
        </svg>
      );
    case "fire-protection":
      return (
        <svg {...common}>
          <path d="M12 22S19 18.2 19 12V5.5L12 2.5L5 5.5V12C5 18.2 12 22 12 22Z" />
          <path d="M12.2 8.2C13.8 10.1 14.6 11.4 14.6 12.9A2.6 2.6 0 1 1 9.4 12.9C9.4 11.9 9.9 11 10.6 10.3C10.8 11.1 11.3 11.5 11.8 11.5C11.4 10.3 11.6 9.2 12.2 8.2Z" />
        </svg>
      );
    case "elv":
      return (
        <svg {...common}>
          <rect x="7" y="7" width="10" height="10" rx="2" />
          <path d="M10 10H14V14H10Z" />
          <path d="M9 3V7M15 3V7M9 17V21M15 17V21M3 9H7M3 15H7M17 9H21M17 15H21" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M3 20H21" />
          <path d="M5 20V8L12 4L19 8V20" />
          <path d="M9 20V13H15V20" />
          <path d="M9 9.5H15" />
        </svg>
      );
  }
}

export function ProBadgeSvg({ name }: { name: "mission" | "vision" | "engineering" | "safety" | "growth" | "quality" }) {
  const common = {
    width: 30,
    height: 30,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  switch (name) {
    case "mission":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
          <path d="M15.5 8.5L20 4M17 4H20V7" />
        </svg>
      );
    case "vision":
      return (
        <svg {...common}>
          <path d="M2.5 12C4.8 7.5 8.1 5.5 12 5.5C15.9 5.5 19.2 7.5 21.5 12C19.2 16.5 15.9 18.5 12 18.5C8.1 18.5 4.8 16.5 2.5 12Z" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3V1.8M18.5 5L19.4 4.1M5.5 5L4.6 4.1" />
        </svg>
      );
    case "safety":
      return (
        <svg {...common}>
          <path d="M12 2.5L4.5 5.8V11.5C4.5 16.8 7.8 20.6 12 22C16.2 20.6 19.5 16.8 19.5 11.5V5.8L12 2.5Z" />
          <path d="M8.8 12.2L11 14.4L15.6 9.8" />
        </svg>
      );
    case "quality":
      return (
        <svg {...common}>
          <circle cx="12" cy="9" r="5.5" />
          <path d="M9.6 9L11.2 10.6L14.6 7.4" />
          <path d="M8.8 13.8L7.5 21.2L12 18.8L16.5 21.2L15.2 13.8" />
        </svg>
      );
    case "growth":
      return (
        <svg {...common}>
          <path d="M4 19H20" />
          <path d="M6 15L10.5 10.5L13.8 13.5L19 7.5" />
          <path d="M15.5 7.5H19V11" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M12 3L4 7.5V16.5L12 21L20 16.5V7.5L12 3Z" />
          <path d="M12 12L20 7.5M12 12V21M12 12L4 7.5" />
        </svg>
      );
  }
}