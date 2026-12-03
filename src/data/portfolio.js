export const EMAIL = "ericklopes02@outlook.com";

export const CAREER_START = new Date(2020, 6, 1); // July 2020

// Full years completed since `start`, so "6+" turns into "7+" every July.
export const fullYearsSince = (start, now = new Date()) => {
  const beforeAnniversary =
    now.getMonth() < start.getMonth() ||
    (now.getMonth() === start.getMonth() && now.getDate() < start.getDate());
  return now.getFullYear() - start.getFullYear() - (beforeAnniversary ? 1 : 0);
};

export const YEARS_EXPERIENCE = fullYearsSince(CAREER_START);

export const SOCIALS = [
  { label: "mail", href: `mailto:${EMAIL}` },
  { label: "github", href: "https://github.com/rckmath" },
  { label: "linkedin", href: "https://linkedin.com/in/rckmath" },
  { label: "steam", href: "https://steamcommunity.com/id/BossBR" },
];

export const PROJECTS = [
  {
    id: "imma-deploy",
    name: "imma-deploy",
    image: "/projects/imma-deploy.png",
    url: "https://github.com/rckmath/ImmaDeploy",
    descKey: "projects.immaDeploy",
  },
  {
    id: "iron-rifas",
    name: "iron-rifas",
    image: "/projects/iron-rifas.png",
    url: "https://gerenciador.ironrifas.com/",
    descKey: "projects.ironRifas",
  },
];
