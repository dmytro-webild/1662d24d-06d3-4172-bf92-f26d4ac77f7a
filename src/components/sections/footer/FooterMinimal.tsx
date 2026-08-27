import type { LucideIcon } from "lucide-react";
import { useButtonClick } from "@/hooks/useButtonClick";
import AutoFillText from "@/components/ui/AutoFillText";
import { resolveIcon } from "@/utils/resolve-icon";

type SocialLink = {
  icon: string | LucideIcon;
  href?: string;
  onClick?: () => void;
};

const renderSocialIcon = (iconName: string | LucideIcon) => {
  if (typeof iconName === "string") {
    const key = iconName.toLowerCase();
    if (key === "youtube") {
      return (
        <svg className="size-4 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      );
    }
    if (key === "instagram") {
      return (
        <svg className="size-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
        </svg>
      );
    }
    if (key === "tiktok") {
      return (
        <svg className="size-4 fill-current" viewBox="0 0 24 24">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.68 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.34V9.37a8.16 8.16 0 0 0 4.91 1.62V7.54a4.85 4.85 0 0 1-1-.85z"/>
        </svg>
      );
    }
  }

  const Icon = resolveIcon(iconName);
  return <Icon className="size-4" strokeWidth={1.5} />;
};

const SocialLinkItem = ({ icon, href, onClick }: SocialLink) => {
  const handleClick = useButtonClick(href, onClick);

  return (
    <button
      onClick={handleClick}
      aria-label={typeof icon === "string" ? icon : "Social link"}
      className="flex items-center justify-center size-10 rounded-full primary-button text-primary-cta-text cursor-pointer hover:opacity-80 transition-opacity"
    >
      {renderSocialIcon(icon)}
    </button>
  );
};

const FooterMinimal = ({
  brand,
  copyright,
  socialLinks,
}: {
  brand: string;
  copyright: string;
  socialLinks?: SocialLink[];
}) => {
  return (
    <footer data-section="footer" aria-label="Site footer" className="relative w-full py-20">
      <div className="flex flex-col w-content-width mx-auto px-10 pb-5 rounded-lg card">
        <AutoFillText className="font-semibold" paddingY="py-5">{brand}</AutoFillText>

        <div className="h-px w-full mb-5 bg-foreground/50" />

        <div className="flex flex-col gap-3 items-center justify-between md:flex-row">
          <span className="text-base opacity-75">{copyright}</span>
          {socialLinks && socialLinks.length > 0 && (
            <div className="flex items-center gap-3">
              {socialLinks.map((link, index) => (
                <SocialLinkItem key={index} icon={link.icon} href={link.href} onClick={link.onClick} />
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};

export default FooterMinimal;
