import type { IconType } from "react-icons";
import { FaTelegram, FaTiktok } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";

type Social = { name: string; href: string; Icon: IconType };

export const SOCIALS: Social[] = [
  { name: "Telegram", href: "https://t.me/Mefthe_Tech", Icon: FaTelegram },
  { name: "TikTok", href: "https://www.tiktok.com/@mefthe.tech", Icon: FaTiktok }, 
  { name: "Gmail", href: "mailto:mefthe.tech7@gmail.com", Icon: SiGmail },
];

export function SocialLinks({ className = "" }: { className?: string }) {
  const items = SOCIALS.filter((s) => s.href);
  if (items.length === 0) return null;
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {items.map(({ name, href, Icon }) => {
        const isMail = href.startsWith("mailto:");
        return (
          <li key={name}>
            <a
              href={href}
              {...(isMail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              aria-label={name}
              title={name}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#293142] text-[#A5ADBA] transition-colors hover:border-[#13A89E] hover:text-[#13A89E]"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}