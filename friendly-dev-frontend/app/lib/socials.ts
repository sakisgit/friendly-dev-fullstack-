import type { IconType } from "react-icons";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export type SocialLink = {
  label: string;
  href: string;
  icon: IconType;
};

export const EMAIL = "thanbogiann@gmail.com";

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/sakisgit", icon: FaGithub },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/athanasios-bogiannidis",
    icon: FaLinkedin,
  },
  { label: "Email", href: `mailto:${EMAIL}`, icon: FaEnvelope },
];

export const CV = {
  href: "/cv/CV_Bogiannidis_Portfolio.pdf",
  downloadName: "Athanasios_Bogiannidis_CV.pdf",
};
