import { Activity, BatteryCharging, Factory, Handshake, Network, ShieldCheck, Sun, Zap } from "lucide-react";
import type { Solution } from "@/lib/content";

const map = {
  battery: BatteryCharging,
  sun: Sun,
  network: Network,
  activity: Activity,
  factory: Factory,
  zap: Zap,
  shield: ShieldCheck,
  handshake: Handshake,
} as const;

export function SolutionIcon({ name, className = "h-6 w-6" }: { name: Solution["icon"]; className?: string }) {
  const Icon = map[name];
  return <Icon className={className} aria-hidden="true" />;
}
