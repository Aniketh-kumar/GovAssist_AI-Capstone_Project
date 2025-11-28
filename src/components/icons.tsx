import type { SVGProps } from 'react';
import {
  type LucideIcon,
  ShoppingCart,
  Users,
  Landmark,
  Construction,
  User,
  LogOut,
  Send,
  LifeBuoy,
  PanelLeft,
  HardHat,
  Server,
  Trees,
  Scroll,
  Mic,
  Globe,
  CarFront,
  HeartPulse,
  School,
  Languages,
} from 'lucide-react';

export const Logo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
);

export const Icons = {
  logo: Logo,
  procurement: ShoppingCart,
  hr: Users,
  finance: Landmark,
  implementation: Construction,
  publicWorks: HardHat,
  it: Server,
  parksRec: Trees,
  cityClerk: Scroll,
  user: User,
  logout: LogOut,
  send: Send,
  help: LifeBuoy,
  menu: PanelLeft,
  mic: Mic,
  externalAffairs: Globe,
  transport: CarFront,
  health: HeartPulse,
  education: School,
  languages: Languages,
};
