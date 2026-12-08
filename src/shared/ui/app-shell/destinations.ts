import { Brain, CalendarDays, Files, Map, MessagesSquare, Settings } from "lucide-react";
import { ROUTES } from "@/shared/routes";

export const destinations = {
  employee: { href: ROUTES.MARKETING_DIRECTOR.ROOT, Icon: MessagesSquare },
  roadmap: { href: ROUTES.ROADMAP.ROOT, Icon: Map },
  brain: { href: ROUTES.BRAIN.ROOT, Icon: Brain },
  deliverables: { href: ROUTES.DELIVERABLES.ROOT, Icon: Files },
  scheduling: { href: ROUTES.SCHEDULING.ROOT, Icon: CalendarDays },
  settings: { href: ROUTES.SETTINGS, Icon: Settings },
} as const;

export type Destination = keyof typeof destinations;
