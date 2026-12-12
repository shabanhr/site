import {
  PORTAIT_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_HANDLE,
} from "@/config";

const [givenName, ...familyNameParts] = SITE_NAME.split(" ");
const familyName = familyNameParts.join(" ");
const personId = `${SITE_URL}/#person`;

const projects = [
  {
    name: "Efferd",
    description:
      "A collection of components and blocks built with shadcn/ui for modern web applications.",
    url: "https://ui.efferd.com",
  },
  {
    name: "Ilhaf",
    description:
      "An online diary for reciters, with the content they need to recite.",
    url: "https://ilhaf.com",
  },
  {
    name: "Shhaz",
    description:
      "Explore millions of names with their origin, meaning, gender, pronunciation, lucky number, and more.",
    url: "https://shhaz.com",
  },
];

export const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@id": `${SITE_URL}/#profilepage`,
  "@type": "ProfilePage" as const,
  name: `${SITE_NAME} — Software Engineer`,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  mainEntity: {
    "@id": personId,
    "@type": "Person" as const,
    name: SITE_NAME,
    givenName,
    familyName,
    alternateName: `@${SOCIAL_HANDLE}`,
    description: "Software engineer and designer from Pakistan.",
    jobTitle: "Software Engineer",
    knowsAbout: ["Software engineering", "Full stack development", "Design"],
    nationality: {
      "@type": "Country" as const,
      name: "Pakistan",
    },
    image: [PORTAIT_URL],
    url: SITE_URL,
    sameAs: [
      `https://x.com/${SOCIAL_HANDLE}`,
      "https://www.linkedin.com/in/sshahaider",
      `https://github.com/${SOCIAL_HANDLE}`,
      `https://www.youtube.com/@${SOCIAL_HANDLE}`,
    ],
  },
  primaryImageOfPage: {
    "@id": `${SITE_URL}/#portrait`,
    "@type": "ImageObject" as const,
    caption: `Portrait of ${SITE_NAME}`,
    contentUrl: PORTAIT_URL,
    url: PORTAIT_URL,
    width: 460,
    height: 460,
  },
  hasPart: projects.map((project) => ({
    "@type": "SoftwareSourceCode" as const,
    name: project.name,
    description: project.description,
    url: project.url,
    creator: {
      "@id": personId,
    },
  })),
};
