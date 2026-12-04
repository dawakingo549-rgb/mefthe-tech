import {
  Code2,
  Compass,
  Cpu,
  Palette,
  Smartphone,
  Terminal,
} from "lucide-react";

import type { ServiceItem } from "@/types";

const serviceIcons = {
  code: Code2,
  smartphone: Smartphone,
  terminal: Terminal,
  cpu: Cpu,
  palette: Palette,
  compass: Compass,
} satisfies Record<ServiceItem["iconName"], typeof Code2>;

export function ServiceIcon({
  name,
  className,
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  const Icon = serviceIcons[name];
  return <Icon className={className} aria-hidden="true" />;
}
