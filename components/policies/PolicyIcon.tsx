export type PolicyIconName =
  | "calendar"
  | "people"
  | "thread"
  | "adjustments"
  | "sparkles"
  | "payment"
  | "size"
  | "measure"
  | "belongings"
  | "hanger";

interface PolicyIconProps {
  name: PolicyIconName;
}

export default function PolicyIcon({ name }: PolicyIconProps) {
  const commonProps = {
    "aria-hidden": true,
    fill: "none",
    focusable: false,
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.5,
    viewBox: "0 0 24 24",
  };

  const paths: Record<PolicyIconName, React.ReactNode> = {
    calendar: <><path d="M6 3v3M18 3v3M4 8h16" /><rect x="4" y="5" width="16" height="16" rx="2" /><path d="M8 12h3M8 16h5" /></>,
    people: <><circle cx="9" cy="8" r="3" /><path d="M3.5 19c.7-3.1 2.5-5 5.5-5s4.8 1.9 5.5 5M16 5.5a3 3 0 0 1 0 5.8M16.5 14c2.1.4 3.4 2 4 4.5" /></>,
    thread: <><path d="M7 4h10l-1 5 2 11H6L8 9 7 4Z" /><path d="M9 4c0 2 1 3 3 3s3-1 3-3M8 14h8" /></>,
    adjustments: <><path d="M5 5h14v14H5zM8 5v3M12 5v2M16 5v3M5 9h3M5 13h2M5 17h3" /></>,
    sparkles: <><path d="m12 3 1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1-4.1-1.4 4.1-1.4L12 3ZM18.5 14l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3ZM6 14.5l.6 1.9 1.9.6-1.9.6L6 19.5l-.6-1.9-1.9-.6 1.9-.6.6-1.9Z" /></>,
    payment: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 9h18M7 15h4" /></>,
    size: <><path d="M5 16 16 5l3 3L8 19H5v-3ZM13 8l3 3M10 11l2 2M7 14l2 2" /></>,
    measure: <><path d="M4 17c4-6 8-8 16-10M5 12c3 0 5 2 5 5s2 4 5 4c3 0 5-2 5-5" /><path d="M7 9h.01M11 7h.01M15 6h.01" /></>,
    belongings: <><path d="M5 9h14l1 11H4L5 9Z" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    hanger: <><path d="M12 7a2 2 0 1 0-2-2M12 7v2L3 17h18l-9-8Z" /></>,
  };

  return <svg {...commonProps}>{paths[name]}</svg>;
}
