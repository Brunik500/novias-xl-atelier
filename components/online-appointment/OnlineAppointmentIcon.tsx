type OnlineIconName = "story" | "video" | "measure" | "dress" | "support" | "delivery";

export default function OnlineAppointmentIcon({ name }: { name: OnlineIconName }) {
  const paths: Record<OnlineIconName, React.ReactNode> = {
    story: <><circle cx="12" cy="8" r="3" /><path d="M5.5 20c.8-4 2.9-6 6.5-6s5.7 2 6.5 6M5 5h2M4 8h2M17 5h2M18 8h2" /></>,
    video: <><rect x="3" y="6" width="13" height="12" rx="2" /><path d="m16 10 5-3v10l-5-3v-4Z" /></>,
    measure: <><path d="M5 16 16 5l3 3L8 19H5v-3ZM13 8l3 3M10 11l2 2M7 14l2 2" /></>,
    dress: <><path d="M8 4h8l-1 5 4 11H5L9 9 8 4Z" /><path d="M10 4c0 2 .7 3 2 3s2-1 2-3M8 14h8" /></>,
    support: <><path d="M6 11a6 6 0 0 1 12 0v5M6 14H4a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2h2v5ZM18 14h2a2 2 0 0 0 2-2v-1a2 2 0 0 0-2-2h-2v5ZM18 16c0 2-1.5 3-4 3" /><circle cx="12" cy="19" r="1" /></>,
    delivery: <><path d="M4 8h11v10H4zM15 11h3l3 3v4h-6v-7Z" /><circle cx="8" cy="19" r="2" /><circle cx="18" cy="19" r="2" /></>,
  };

  return (
    <svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24">
      {paths[name]}
    </svg>
  );
}

export type { OnlineIconName };
