declare module "lucide-react" {
  import type { ComponentType, SVGProps } from "react";

  type IconComponent = ComponentType<SVGProps<SVGSVGElement> & {
    size?: string | number;
    strokeWidth?: number;
    absoluteStrokeWidth?: boolean;
  }>;

  export const ArrowDown: IconComponent;
  export const ArrowLeft: IconComponent;
  export const ArrowRight: IconComponent;
  export const ArrowUpRight: IconComponent;
  export const Bookmark: IconComponent;
  export const CalendarClock: IconComponent;
  export const Check: IconComponent;
  export const ChevronDown: IconComponent;
  export const Compass: IconComponent;
  export const Gift: IconComponent;
  export const Heart: IconComponent;
  export const House: IconComponent;
  export const Instagram: IconComponent;
  export const Mail: IconComponent;
  export const MapPin: IconComponent;
  export const Moon: IconComponent;
  export const Pin: IconComponent;
  export const RotateCcw: IconComponent;
  export const Search: IconComponent;
  export const SlidersHorizontal: IconComponent;
  export const Sparkles: IconComponent;
  export const Sun: IconComponent;
  export const Trash2: IconComponent;
  export const X: IconComponent;
}
