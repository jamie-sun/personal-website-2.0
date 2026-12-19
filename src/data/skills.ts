import type { ComponentType, SVGProps } from "react";
import {
  AlpineIcon,
  FigmaIcon,
  FlaskIcon,
  GitIcon,
  GithubIcon,
  GraphqlIcon,
  HtmlIcon,
  JavaScriptIcon,
  JsonIcon,
  KlaviyoIcon,
  LiquidIcon,
  NextIcon,
  PostmanIcon,
  PythonIcon,
  ReactIcon,
  SassIcon,
  TailwindIcon,
  TypescriptIcon,
  ViteIcon,
  VueIcon,
} from "@/components/icons";

export interface SkillData {
  name: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const skillsData: SkillData[] = [
  {
    name: "Alpine.js",
    icon: AlpineIcon,
  },
  {
    name: "Figma",
    icon: FigmaIcon,
  },
  {
    name: "Flask",
    icon: FlaskIcon,
  },
  {
    name: "Git",
    icon: GitIcon,
  },
  {
    name: "GitHub",
    icon: GithubIcon,
  },
  {
    name: "GraphQL",
    icon: GraphqlIcon,
  },
  {
    name: "HTML",
    icon: HtmlIcon,
  },
  {
    name: "JavaScript",
    icon: JavaScriptIcon,
  },
  {
    name: "JSON",
    icon: JsonIcon,
  },
  {
    name: "Klaviyo",
    icon: KlaviyoIcon,
  },
  {
    name: "Liquid",
    icon: LiquidIcon,
  },
  {
    name: "Next.js",
    icon: NextIcon,
  },
  {
    name: "Postman",
    icon: PostmanIcon,
  },
  {
    name: "Python",
    icon: PythonIcon,
  },
  {
    name: "React",
    icon: ReactIcon,
  },
  {
    name: "Sass",
    icon: SassIcon,
  },
  {
    name: "Tailwind",
    icon: TailwindIcon,
  },
  {
    name: "TypeScript",
    icon: TypescriptIcon,
  },
  {
    name: "Vite",
    icon: ViteIcon,
  },
  {
    name: "Vue",
    icon: VueIcon,
  },
];

export default skillsData;
