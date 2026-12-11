import {
  Activity,
  Anchor,
  Award,
  BarChart3,
  Building2,
  Clock,
  Cog,
  Cpu,
  Layers,
  Leaf,
  ListChecks,
  ShieldCheck,
  Sliders,
  Sun,
  Users,
  Zap,
} from "lucide-react";

const iconRegistry = {
  zap: Zap,
  cpu: Cpu,
  sun: Sun,
  anchor: Anchor,
  cog: Cog,
  activity: Activity,
  building: Building2,
  leaf: Leaf,
  layers: Layers,
  users: Users,
  sliders: Sliders,
  shield: ShieldCheck,
  chart: BarChart3,
  clock: Clock,
  list: ListChecks,
  award: Award,
} as const;

export type IconName = keyof typeof iconRegistry;

export function DynamicIcon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  const Icon = iconRegistry[name] ?? Zap;
  return <Icon className={className} aria-hidden="true" />;
}
