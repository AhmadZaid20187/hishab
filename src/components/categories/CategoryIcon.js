import {
  Baby, Banknote, Briefcase, Bus, Car, Clapperboard, Coffee, Dumbbell, Gift, GraduationCap,
  HeartPulse, House, Laptop, PawPrint, PiggyBank, Plane, ReceiptText, Shapes, ShoppingBag,
  Smartphone, TrendingUp, Utensils, Wrench, Zap,
} from "lucide-react";
import { CATEGORY_COLORS } from "@/lib/categories";

// One picture for each name in CATEGORY_ICONS (src/lib/categories.js)
const ICONS = {
  food: Utensils,
  coffee: Coffee,
  transport: Bus,
  car: Car,
  travel: Plane,
  home: House,
  bills: ReceiptText,
  electricity: Zap,
  phone: Smartphone,
  shopping: ShoppingBag,
  health: HeartPulse,
  fitness: Dumbbell,
  education: GraduationCap,
  entertainment: Clapperboard,
  child: Baby,
  pet: PawPrint,
  repair: Wrench,
  salary: Banknote,
  freelance: Laptop,
  work: Briefcase,
  savings: PiggyBank,
  investment: TrendingUp,
  gift: Gift,
  other: Shapes,
};

export default function CategoryIcon({ icon, color }) {
  const Picture = ICONS[icon] ?? ICONS.other;
  const hex = CATEGORY_COLORS[color] ?? CATEGORY_COLORS.gray;

  return (
    <span
      className="flex size-10 shrink-0 items-center justify-center rounded-xl"
      style={{ color: hex, backgroundColor: `color-mix(in oklab, ${hex} 14%, transparent)` }}
    >
      <Picture aria-hidden="true" className="size-5" />
    </span>
  );
}
