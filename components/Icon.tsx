type IconName =
  | "book"
  | "user-plus"
  | "users"
  | "trophy"
  | "teacher"
  | "mail"
  | "calendar"
  | "students"
  | "graduation"
  | "building"
  | "phone"
  | "download"
  | "arrow-right"
  | "whatsapp"
  | "arrow-up";

function IconPath({ name }: { name: IconName }) {
  switch (name) {
    case "book":
      return <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4H18v15H7.5A2.5 2.5 0 0 0 5 21.5zM18 4h-2.5A2.5 2.5 0 0 0 13 6.5V19" />;
    case "user-plus":
      return <>
        <path d="M9 14a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z" />
        <path d="M3 20a6 6 0 0 1 12 0" />
        <path d="M19 8v6" />
        <path d="M16 11h6" />
      </>;
    case "users":
      return <>
        <path d="M9 14a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z" />
        <path d="M17 15a3 3 0 1 0-3-3 3 3 0 0 0 3 3Z" />
        <path d="M2.5 20a5.5 5.5 0 0 1 11 0" />
        <path d="M12.5 20a4 4 0 0 1 8 0" />
      </>;
    case "trophy":
      return <>
        <path d="M8 4h8v3a4 4 0 0 1-8 0z" />
        <path d="M6 6H4a2 2 0 0 0 2 2" />
        <path d="M18 6h2a2 2 0 0 1-2 2" />
        <path d="M12 11v4" />
        <path d="M9 20h6" />
        <path d="M10 15h4" />
      </>;
    case "teacher":
      return <>
        <path d="M4 20h16" />
        <path d="M8 20v-6a4 4 0 0 1 8 0v6" />
        <path d="M9 10h6" />
        <path d="M12 10v-4" />
      </>;
    case "mail":
      return <path d="M4 6h16v12H4zM4 7l8 6 8-6" />;
    case "calendar":
      return <>
        <path d="M7 3v3" />
        <path d="M17 3v3" />
        <path d="M4 8h16" />
        <rect x="4" y="5" width="16" height="16" rx="2" />
        <path d="M8 12h1" />
        <path d="M11 12h1" />
      </>;
    case "students":
      return <>
        <path d="M8 14a3 3 0 1 0-3-3 3 3 0 0 0 3 3Z" />
        <path d="M16 14a3 3 0 1 0-3-3 3 3 0 0 0 3 3Z" />
        <path d="M4 20a4 4 0 0 1 8 0" />
        <path d="M12 20a4 4 0 0 1 8 0" />
      </>;
    case "graduation":
      return <>
        <path d="M3 8l9-4 9 4-9 4-9-4Z" />
        <path d="M7 10v4c0 1.7 2.2 3 5 3s5-1.3 5-3v-4" />
        <path d="M21 12v5" />
      </>;
    case "building":
      return <>
        <path d="M4 21h16" />
        <path d="M6 21V7h12v14" />
        <path d="M9 11h1" />
        <path d="M12 11h1" />
        <path d="M9 15h1" />
        <path d="M12 15h1" />
      </>;
    case "phone":
      return <path d="M5 4h4l2 5-3 2a14 14 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 4 6a2 2 0 0 1 1-2Z" />;
    case "download":
      return <>
        <path d="M12 3v10" />
        <path d="M8 9l4 4 4-4" />
        <path d="M5 21h14" />
      </>;
    case "arrow-right":
      return <>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </>;
    case "whatsapp":
      return <>
        <path d="M20 11.8a8 8 0 1 1-3-6.2L20 4l-1.1 3.5A7.9 7.9 0 0 1 20 11.8Z" />
        <path d="M9.5 8.5c.3-.6.8-.7 1.2-.4l.8 1c.2.3.2.7 0 1l-.7 1c.5 1 1.5 2 2.5 2.5l1-.7c.3-.2.7-.2 1 0l1 .8c.3.3.2.9-.4 1.2-.9.5-2.1.7-3.4.3-2.1-.7-4.6-3.2-5.3-5.3-.4-1.3-.2-2.5.3-3.4Z" />
      </>;
    case "arrow-up":
      return <>
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </>;
    default:
      return null;
  }
}

export function Icon({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <IconPath name={name} />
    </svg>
  );
}
