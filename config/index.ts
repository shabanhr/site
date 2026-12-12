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

export const WORK_EXPERIENCES = [
  {
    title: "Efferd",
    tagline: "latest one",
    description:
      "A collection of components/blocks build using shadcn/ui for building modern web applications.",
    url: "https://ui.efferd.com",
  },
  {
    title: "Ambassador at 21st Dev",
    tagline: "joind in Fed 2025",
    description:
      "I am an ambassador at 21st.dev. I contribute to the community by sharing my components and knowledge with others.",
    url: `https://21st.dev/community/${SOCIAL_HANDLE}`,
  },
  {
    title: "Ilhaf",
    tagline: "acquired",
    description:
      "Ilhaf is an online diary for reciters. where reciters can find all the content they need to recite.",
    url: "https://ilhaf.com",
  },
  {
    title: "Shhaz",
    tagline: "built when I was 15",
    description:
      "shhaz.com - Explore millions of names with their origin, meaning, gender, pronunciation, lucky number, and more.",
    url: "https://shhaz.com",
  },
];
