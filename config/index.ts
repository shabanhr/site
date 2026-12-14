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
  id: string;
  name: string;
  status: "active" | "inactive" | "archived";
  url?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "efferd",
    name: "Efferd",
    description: "shadcn/ui components and blocks for modern web apps.",
    url: "https://ui.efferd.com",
    status: "active",
  },
  {
    id: "ilhaf",
    name: "Ilhaf",
    description: "An online diary where reciters find content to recite.",
    url: "https://ilhaf.com",
    status: "active",
  },
  {
    id: "shhaz",
    name: "Shhaz",
    description: "Explore millions of names, meanings, origins, and more.",
    url: "https://shhaz.com",
    status: "inactive",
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
