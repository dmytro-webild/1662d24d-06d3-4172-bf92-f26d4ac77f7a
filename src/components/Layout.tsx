import FooterMinimal from '@/components/sections/footer/FooterMinimal';
import NavbarFullscreenStatic from '@/components/ui/NavbarFullscreenStatic';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import CursorTracker from "@/components/custom/CursorTracker";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
    {
      "name": "Om Mathias",
      "href": "#about"
    },
    {
      "name": "Træningsforløb",
      "href": "#features"
    },
    {
      "name": "Book Tid",
      "href": "https://www.puregym.dk/personlig-traener-book"
    },
    {
      "name": "Hero",
      "href": "#hero"
    },
    {
      "name": "Pricing",
      "href": "#pricing"
    },
    {
      "name": "Metrics",
      "href": "#metrics"
    },
    {
      "name": "Testimonials",
      "href": "#testimonials"
    }
  ];

  return (
    <StyleProvider buttonVariant="arrow" siteBackground="gridDots" heroBackground="cornerGlow">
      <div 
        className="fixed inset-0 -z-50 pointer-events-none bg-cover bg-center bg-no-repeat bg-fixed"
        style={{
          backgroundImage: `url('https://storage.googleapis.com/webild/users/user_3IGXlaXlioq6ONKLHi0xZQaDXvW/uploaded-1787846647270-imnfh4p7.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-black/45" />
      </div>
      <SiteBackgroundSlot />
      <CursorTracker />
      <SectionErrorBoundary name="navbar">
        <NavbarFullscreenStatic
          logo="Mathias Havbo"
          ctaButton={{
            text: "Book Gratis Samtale",
            href: "https://www.puregym.dk/personlig-traener-book",
          }}
          navItems={navItems}
        />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterMinimal
          brand="Mathias Havbo Fitness"
          copyright="© 2026 Mathias Havbo Fitness. Alle rettigheder forbeholdes."
          socialLinks={[
            {
              icon: "Youtube",
              href: "https://www.youtube.com/@l0adfitness",
            },
            {
              icon: "Instagram",
              href: "https://www.instagram.com/mathias.havbo",
            },
            {
              icon: "Tiktok",
              href: "https://www.tiktok.com/@mathiashavboriis",
            },
          ]}
        />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}