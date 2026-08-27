import AboutTextSplit from '@/components/sections/about/AboutTextSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FeaturesBorderGlow from '@/components/sections/features/FeaturesBorderGlow';
import HeroTiltedCards from '@/components/sections/hero/HeroTiltedCards';
import MetricsFeatureCards from '@/components/sections/metrics/MetricsFeatureCards';
import PricingMediaCards from '@/components/sections/pricing/PricingMediaCards';
import TestimonialMarqueeOverlayCards from '@/components/sections/testimonial/TestimonialMarqueeOverlayCards';
import { Activity, LineChart, Utensils } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroTiltedCards
      tag="Personlig Træning"
      title="Mathias Havbo: Din Vej til Resultater"
      description="Book en samtale til 0,- og start din fitnessrejse i dag. Personlig træning tilpasset dit niveau og dine mål."
      primaryButton={{
        text: "Book din tid nu",
        href: "https://www.puregym.dk/personlig-traener-book",
      }}
      secondaryButton={{
        text: "Se træningsforløb",
        href: "#about",
      }}
      items={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-boxer-training-gym_1303-18869.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/tattooed-fit-man-doing-exercise-gym_343596-2611.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-coach-helping-kids_23-2150363782.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-black-dumbbell-gym_23-2147827464.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-female-boxer-putting-protective-gloves_23-2148426172.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutTextSplit
      title="Hvem er Mathias?"
      descriptions={[
        "Som din personlige træner i PureGym er mit mål at guide dig mod en stærkere og sundere livsstil. Jeg tror på evidensbaseret træning og personlig motivation.",
        "Jeg arbejder med alt fra vægttab og muskelopbygning til øget velvære i hverdagen. Sammen skaber vi en plan, der holder i længden.",
      ]}
      primaryButton={{
        text: "Book samtale",
        href: "https://www.puregym.dk/personlig-traener-book",
      }}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesBorderGlow
      tag="Træningsforløb"
      title="Hvad kan du forvente?"
      description="Effektive forløb skræddersyet til dine unikke behov og fysiske formåen."
      features={[
        {
          icon: Activity,
          title: "Personlig Træningsplan",
          description: "Programmeret efter dine mål, uanset om det er vægttab eller øget styrke.",
        },
        {
          icon: Utensils,
          title: "Kostvejledning",
          description: "Nemme og realistiske værktøjer til din daglige ernæring.",
        },
        {
          icon: LineChart,
          title: "Opfølgning & Data",
          description: "Vi måler dine fremskridt løbende, så vi altid ved, at vi er på rette vej.",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="pricing" data-section="pricing">
    <SectionErrorBoundary name="pricing">
          <PricingMediaCards
      tag="Forløb"
      title="Vælg dit forløb"
      description="Start din rejse i dag. Alle forløb starter med en gratis samtale."
      plans={[
        {
          tag: "Kom i gang",
          price: "1999,-",
          period: "/md",
          features: [
            "1 ugentlig session",
            "Kost-guide",
            "Online support",
          ],
          primaryButton: {
            text: "Book nu",
            href: "https://www.puregym.dk/personlig-traener-book",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/psychotherapist-showing-rorschach-test-card-female-patient-clinic_23-2148036565.jpg",
        },
        {
          tag: "Transformation",
          price: "3499,-",
          period: "/md",
          features: [
            "2 ugentlige sessioner",
            "Kostplan",
            "Ugentlig måling",
          ],
          primaryButton: {
            text: "Book nu",
            href: "https://www.puregym.dk/personlig-traener-book",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/vlogger-making-sport-tutorials_23-2149151566.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsFeatureCards
      tag="Resultater"
      title="Data der taler"
      description="Vi optimerer din træning gennem målbare resultater."
      metrics={[
        {
          value: "500+",
          title: "Klienter hjulpet",
          features: [
            "Transformationer",
            "Styrkeforøgelse",
            "Vægttab",
          ],
        },
        {
          value: "10.000",
          title: "Træningstimer",
          features: [
            "Erfaring",
            "Professionalisme",
            "Dedikation",
          ],
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialMarqueeOverlayCards
      tag="Succeshistorier"
      title="Klienter der har gjort en forskel"
      description="Se hvordan andre har forvandlet deres hverdag med Mathias."
      testimonials={[
        {
          name: "Morten Jensen",
          role: "Kontoransat",
          company: "PureGym",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-fit-man-gym_23-2150289978.jpg",
        },
        {
          name: "Sarah Nielsen",
          role: "Studerende",
          company: "PureGym",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-fitness-woman-sportswear-with-headband-showing-clipboard-with-blank-pages-pointing-with-pen-it-smiling-friendly-standing-orange-wall_141793-50079.jpg",
        },
        {
          name: "Jens Hansen",
          role: "Selvstændig",
          company: "PureGym",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-women-taking-selfie_23-2149338051.jpg",
        },
        {
          name: "Lone Jensen",
          role: "Lærer",
          company: "PureGym",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-coach-helping-girl_23-2150363720.jpg",
        },
        {
          name: "Peter Holm",
          role: "IT-arkitekt",
          company: "PureGym",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-people-doing-pilates_23-2150678648.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Kom i gang"
      text="Er du klar til at tage det første skridt mod dine mål?"
      primaryButton={{
        text: "Book din gratis samtale",
        href: "https://www.puregym.dk/personlig-traener-book",
      }}
      secondaryButton={{
        text: "Kontakt mig via mail",
        href: "mailto:info@puregym.dk",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
