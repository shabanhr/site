import { EfferdIcon } from "@/components/icons/efferd-icon";
import { IlhafIcon } from "@/components/icons/ilhaf-icon";
import { PhectorIcon } from "@/components/icons/phector-icon";
import { ShhazIcon } from "@/components/icons/shhaz-icon";
import { XpodexIcon } from "@/components/icons/xpodex-icon";

export const SOCIAL_HANDLE = "shabanhr";
export const SITE_NAME = "Shaban Haider";
export const SITE_DESCRIPTION =
  "A 18 year old full stack developer and designer.";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://shabanhaider.com";

export const PORTAIT_URL = `https://github.com/${SOCIAL_HANDLE}.png`;

export const SOCIAL_LINKS = {
  github: `https://github.com/${SOCIAL_HANDLE}`,
  linkedin: `https://linkedin.com/in/${SOCIAL_HANDLE}`,
  youtube: `https://youtube.com/@${SOCIAL_HANDLE}`,
  x: `https://x.com/${SOCIAL_HANDLE}`,
} as const;

export interface Project {
  description: string;
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  id: string;
  name: string;
  status: "active" | "archived";
  url?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "efferd",
    name: "Efferd",
    description: "shadcn/ui blocks for modern web apps.",
    url: "https://ui.efferd.com",
    icon: EfferdIcon,
    status: "active",
  },
  {
    id: "xpodex",
    name: "Xpodex",
    description: "A modern platform to run fitness businesses.",
    url: "https://xpodex.com",
    icon: XpodexIcon,
    status: "active",
  },
  {
    id: "ilhaf",
    name: "Ilhaf",
    description: "An online diary for Islamic reciters.",
    url: "https://ilhaf.com",
    icon: IlhafIcon,
    status: "active",
  },
  {
    id: "shhaz",
    name: "Shhaz",
    description: "A database of names and their meanings.",
    icon: ShhazIcon,
    status: "archived",
  },
  {
    id: "phector",
    name: "Phector",
    description: "A platform for multiple online stores.",
    icon: PhectorIcon,
    status: "archived",
  },
];

export const WORK_EXPERIENCES = [
  {
    name: "Ambassador at 21st Dev",
    description:
      "I am an ambassador at 21st.dev. I contribute to the community by sharing my components and knowledge with others.",
    url: `https://21st.dev/community/${SOCIAL_HANDLE}`,
  },
];
