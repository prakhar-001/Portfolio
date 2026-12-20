import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const icons = {
  linkedin: FaLinkedin,
  github: FaGithub,
  x: FaXTwitter,
  instagram: FaInstagram,
};

export default function SocialIcon({ id }) {
  const Icon = icons[id];
  return <Icon aria-hidden="true" />;
}
