import RailReveal from "./RailReveal";
import { intlSocial } from "@/lib/intl/regions";

const paths: Record<keyof typeof intlSocial, string> = {
  WhatsApp:
    "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 1.8a8.2 8.2 0 1 1-4.2 15.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 0 1 12 3.8Zm-3.5 4c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.3s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5 0 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.2-.3-.2-.6-.4l-2-.9c-.3-.1-.5-.2-.7.1l-.9 1.2c-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.5.3-.5v-.6l-.9-2.2c-.2-.5-.5-.5-.7-.5h-.5Z",
  Facebook: "M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1C16.5 4 15.5 4 14.4 4 12 4 10.3 5.4 10.3 8.1v2.5H7.5v3.2h2.8V22h3.2Z",
  Instagram:
    "M12 3.8c2.7 0 3 0 4 .1 2.7.1 4 1.4 4.1 4.1.1 1 .1 1.3.1 4s0 3-.1 4c-.1 2.7-1.4 4-4.1 4.1-1 .1-1.3.1-4 .1s-3 0-4-.1c-2.7-.1-4-1.4-4.1-4.1-.1-1-.1-1.3-.1-4s0-3 .1-4C4 5.3 5.3 4 8 3.9c1-.1 1.3-.1 4-.1ZM12 2C9.3 2 8.9 2 7.9 2.1 4.2 2.2 2.2 4.2 2.1 7.9 2 8.9 2 9.3 2 12s0 3.1.1 4.1c.1 3.7 2.1 5.7 5.8 5.8 1 .1 1.4.1 4.1.1s3.1 0 4.1-.1c3.7-.1 5.7-2.1 5.8-5.8.1-1 .1-1.4.1-4.1s0-3.1-.1-4.1c-.1-3.7-2.1-5.7-5.8-5.8C15.1 2 14.7 2 12 2Zm0 4.9a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2Zm0 8.4a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6Zm5.3-9.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z",
  LinkedIn: "M4.5 3A2 2 0 1 0 4.5 7a2 2 0 0 0 0-4ZM3 8.8h3.2V21H3V8.8Zm5.4 0h3v1.7c.5-1 1.8-2 3.7-2 3.9 0 4.9 2.3 4.9 5.7V21h-3.2v-6c0-1.5-.3-2.9-2.1-2.9s-2.1 1.3-2.1 2.8V21H8.4V8.8Z",
  YouTube: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.7 19 12 19 12 19s6.3 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z",
};

type Channel = keyof typeof intlSocial;
const channels = Object.keys(intlSocial) as Channel[];

// One round badge: a pale face, a dark ring and mark, and a soft shadow thrown to one side.
const badge =
  "flex items-center justify-center rounded-full border-2 border-[#14122b] bg-[#f1f1f4] text-[#14122b] shadow-[5px_6px_10px_-2px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7b1830] hover:bg-white hover:text-[#7b1830]";

function Badge({ name, size, icon }: { name: Channel; size: string; icon: string }) {
  const href = intlSocial[name];
  const mark = (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={icon} fill="currentColor">
      <path d={paths[name]} />
    </svg>
  );
  // A channel with an address in `intlSocial` is a link; one without is shown but not yet linked.
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name} className={`${badge} ${size}`}>
      {mark}
    </a>
  ) : (
    <span role="img" aria-label={name} title={name} className={`${badge} ${size}`}>
      {mark}
    </span>
  );
}

/** One Glyde's social channels as a row of round badges. */
export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul dir="ltr" className={`flex flex-wrap items-center gap-3 ${className}`}>
      {channels.map((name) => (
        <li key={name}>
          <Badge name={name} size="h-12 w-12" icon="h-[22px] w-[22px]" />
        </li>
      ))}
    </ul>
  );
}

/**
 * The same badges as a column pinned to the edge of the screen, halfway down,
 * on every page, shown once the opening section has scrolled away. Phones have no spare edge, so they use the footer row.
 */
export function SocialRail() {
  return (
    <RailReveal>
      <ul className="flex flex-col gap-2">
        {channels.map((name) => (
          <li key={name}>
            <Badge name={name} size="h-10 w-10" icon="h-[18px] w-[18px]" />
          </li>
        ))}
      </ul>
    </RailReveal>
  );
}
