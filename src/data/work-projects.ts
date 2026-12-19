import type { ImageMetadata } from "astro";

import ajeDesktop from "@/assets/work-projects/desktop/aje.png";
import b2bDesktop from "@/assets/work-projects/desktop/b2b-order-agent.png";
import bendonDesktop from "@/assets/work-projects/desktop/bendon.png";
import bondiDesktop from "@/assets/work-projects/desktop/bondi.png";
import lifePharmacyDesktop from "@/assets/work-projects/desktop/life-pharmacy.png";
import moochiDesktop from "@/assets/work-projects/desktop/moochi.png";
import victorSportsDesktop from "@/assets/work-projects/desktop/victor-sports.png";
import walkerHallDesktop from "@/assets/work-projects/desktop/walker-and-hall.png";

import ajeMobile from "@/assets/work-projects/mobile/aje.png";
import bendonMobile from "@/assets/work-projects/mobile/bendon.png";
import bondiMobile from "@/assets/work-projects/mobile/bondi.png";
import lifePharmacyMobile from "@/assets/work-projects/mobile/life-pharmacy.png";
import moochiMobile from "@/assets/work-projects/mobile/moochi.png";
import victorSportsMobile from "@/assets/work-projects/mobile/victor-sports.png";
import walkerHallMobile from "@/assets/work-projects/mobile/walker-and-hall.png";

export interface ProjectData {
  name: string;
  desktopImage: ImageMetadata;
  mobileImage?: ImageMetadata;
  tech: string[];
  description: string[];
  url?: string;
}

const projectsData: ProjectData[] = [
  {
    name: "Aje",
    desktopImage: ajeDesktop,
    mobileImage: ajeMobile,
    tech: ["SASS", "jQuery", "Liquid", "Shopify Plus"],
    description: [
      "Australian fashion ecommerce project",
      "Main developer building both the initial Aje website and their mini project Aje Athletica during project phases",
      "Sole developer for the project as managed services",
      "Site launch returned successful results in increasing conversion rate by 135% compared to their previous site",
      "International sites for global regions including the US, AU and NZ",
    ],
    url: "https://aje.com",
  },
  {
    name: "B2B Order Agent",
    desktopImage: b2bDesktop,
    tech: ["React", "Next.js", "TypeScript", "Tailwind"],
    description: [
      "Internal B2B ordering platform for streamlining wholesale operations",
      "Built custom order management workflows for business clients",
    ],
  },
  {
    name: "Bendon",
    desktopImage: bendonDesktop,
    mobileImage: bendonMobile,
    tech: ["Liquid", "Shopify Plus", "SASS", "JavaScript"],
    description: [
      "New Zealand lingerie and intimate apparel brand",
      "Full ecommerce rebuild on Shopify Plus platform",
    ],
    url: "https://bendon.com",
  },
  {
    name: "Bondi Sands",
    desktopImage: bondiDesktop,
    mobileImage: bondiMobile,
    tech: ["Liquid", "Shopify Plus", "SASS", "Alpine.js"],
    description: [
      "Australian self-tanning and skincare brand",
      "Ecommerce development on Shopify Plus with multi-region support",
    ],
    url: "https://bondisands.com.au",
  },
  {
    name: "Life Pharmacy",
    desktopImage: lifePharmacyDesktop,
    mobileImage: lifePharmacyMobile,
    tech: ["Liquid", "Shopify Plus", "SASS", "JavaScript"],
    description: [
      "New Zealand's largest pharmacy retail chain",
      "Large-scale Shopify Plus ecommerce development",
    ],
    url: "https://lifepharmacy.co.nz",
  },
  {
    name: "Moochi",
    desktopImage: moochiDesktop,
    mobileImage: moochiMobile,
    tech: ["Liquid", "Shopify", "SASS", "JavaScript"],
    description: [
      "New Zealand contemporary women's fashion brand",
      "Custom Shopify theme development with bespoke design",
    ],
    url: "https://moochi.co.nz",
  },
  {
    name: "Victor Sports",
    desktopImage: victorSportsDesktop,
    mobileImage: victorSportsMobile,
    tech: ["Liquid", "Shopify", "SASS", "JavaScript"],
    description: [
      "Sports equipment and apparel ecommerce store",
      "Custom Shopify theme with advanced product filtering",
    ],
  },
  {
    name: "Walker & Hall",
    desktopImage: walkerHallDesktop,
    mobileImage: walkerHallMobile,
    tech: ["Liquid", "Shopify Plus", "SASS", "JavaScript"],
    description: [
      "New Zealand's iconic jewellery and watch retailer",
      "Full Shopify Plus rebuild with custom jewellery configurator",
    ],
    url: "https://walkerandhall.co.nz",
  },
];

export default projectsData;
