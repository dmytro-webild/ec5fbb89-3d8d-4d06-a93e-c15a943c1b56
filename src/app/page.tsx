"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="largeSmallSizeMediumTitles"
        background="fluid"
        cardStyle="gradient-radial"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Accueil",
          id: "hero",
        },
        {
          name: "À propos",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Tarifs",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Caballero De La Rubia"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Caballero De La Rubia"
      description="Objets artisanaux uniques pour sublimer votre intérieur. Découvrez notre sélection d'accessoires bohèmes et ethniques façonnés à la main."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-building-her-own-dried-flowers-arrangement_23-2149626691.jpg?_wi=1",
          imageAlt: "Artisanal boutique interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-craftmaster-pottery-shop_1303-23735.jpg?_wi=1",
          imageAlt: "Artisan craft workshop",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-woman-painting-pine-cones-christmas_23-2148719546.jpg?_wi=1",
          imageAlt: "Handmade jewelry display",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-arrangement-modern-vases_23-2149646502.jpg?_wi=1",
          imageAlt: "Ethnic pottery collection",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-building-her-own-dried-flowers-arrangement_23-2149626639.jpg?_wi=1",
          imageAlt: "Artisanal decor setting",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-woman-painting-pine-cones-christmas_23-2148719546.jpg?_wi=2",
          imageAlt: "Handmade jewelry detail",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-arrangement-modern-vases_23-2149646502.jpg?_wi=2",
          imageAlt: "Ethnic decoration object",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hands-making-ribbon_23-2148876444.jpg?_wi=1",
          imageAlt: "Personalized gift box",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-building-her-own-dried-flowers-arrangement_23-2149626691.jpg?_wi=2",
          imageAlt: "Bohemian boutique interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-craftmaster-pottery-shop_1303-23735.jpg?_wi=2",
          imageAlt: "Natural material craft",
        },
      ]}
      buttons={[
        {
          text: "Demander un devis",
          href: "#contact",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/woman-craftmaster-pottery-shop_1303-23735.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-building-her-own-dried-flowers-arrangement_23-2149626691.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-woman-painting-pine-cones-christmas_23-2148719546.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-arrangement-modern-vases_23-2149646502.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-hands-making-ribbon_23-2148876444.jpg",
          alt: "Client 5",
        },
      ]}
      avatarText="Rejoignez plus de 500 passionnés d'artisanat"
      marqueeItems={[
        {
          type: "text",
          text: "Artisanat Authentique",
        },
        {
          type: "text",
          text: "Fait Main",
        },
        {
          type: "text",
          text: "Design Bohème",
        },
        {
          type: "text",
          text: "Qualité Unique",
        },
        {
          type: "text",
          text: "Ethique & Durable",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="L'Artisanat au cœur de notre passion"
      description="Yolanda Caballero De La Rubia vous accueille dans son univers dédié à l'authenticité. Passionnée par l'artisanat du monde, chaque pièce est sélectionnée avec une attention rigoureuse pour sa qualité et son histoire."
      metrics={[
        {
          value: "100%",
          title: "Objets Artisanaux",
        },
        {
          value: "Unique",
          title: "Sélection",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/woman-craftmaster-pottery-shop_1303-23735.jpg?_wi=3"
      imageAlt="Yolanda Caballero De La Rubia portrait"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentySix
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Bijoux artisanaux",
          description: "Créations uniques alliant tradition et modernité.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-woman-painting-pine-cones-christmas_23-2148719546.jpg?_wi=3",
          buttonIcon: "Sparkles",
        },
        {
          title: "Décoration ethnique",
          description: "Objets apportant chaleur et âme à vos espaces.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-arrangement-modern-vases_23-2149646502.jpg?_wi=3",
          buttonIcon: "Sparkles",
        },
        {
          title: "Cadeaux personnalisés",
          description: "Trouvez le cadeau idéal, chargé d'histoire.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hands-making-ribbon_23-2148876444.jpg?_wi=2",
          buttonIcon: "Sparkles",
        },
        {
          title: "Conseils en décoration",
          description: "Accompagnement pour sublimer vos intérieurs.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-building-her-own-dried-flowers-arrangement_23-2149626639.jpg?_wi=2",
          buttonIcon: "Sparkles",
        },
      ]}
      title="Nos Services"
      description="Découvrez notre gamme de services artisanaux pensés pour votre intérieur."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "p1",
          badge: "Basique",
          price: "29€",
          subtitle: "Offre Découverte",
          buttons: [
            {
              text: "Sélectionner",
              href: "#contact",
            },
          ],
          features: [
            "Sélection artisanale",
            "Conseil standard",
          ],
        },
        {
          id: "p2",
          badge: "Premium",
          price: "79€",
          subtitle: "Sélection Premium",
          buttons: [
            {
              text: "Sélectionner",
              href: "#contact",
            },
          ],
          features: [
            "Haut de gamme",
            "Packaging cadeau",
          ],
        },
        {
          id: "p3",
          badge: "Sur-mesure",
          price: "149€",
          subtitle: "Coffret Cadeau",
          buttons: [
            {
              text: "Sélectionner",
              href: "#contact",
            },
          ],
          features: [
            "Ultra-personnalisé",
            "Accompagnement VIP",
          ],
        },
      ]}
      title="Nos Tarifs"
      description="Des formules adaptées à chaque envie."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      text="CABALLERO DE LA RUBIA YOLANDA - EI | SIREN: 103003315 | 52 Rue de Saint-Denis, 93300 Aubervilliers. Contactez-nous par email à contact@caballerodelarubia.fr ou au +33 1 84 56 72 19."
      buttons={[
        {
          text: "Envoyer",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      columns={[
        {
          title: "Légal",
          items: [
            {
              label: "Mentions légales",
              href: "#",
            },
            {
              label: "Confidentialité",
              href: "#",
            },
            {
              label: "CGV",
              href: "#",
            },
          ],
        },
        {
          title: "Boutique",
          items: [
            {
              label: "À propos",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      copyrightText="© 2026 CABALLERO DE LA RUBIA YOLANDA – Tous droits réservés"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
