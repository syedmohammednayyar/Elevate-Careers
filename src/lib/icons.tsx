import {
  FileText,
  Compass,
  MessageSquare,
  Share2,
  Briefcase,
  Users,
  Map,
  Target,
  Eye,
  TrendingUp,
  Award,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  FileText,
  Compass,
  MessageSquare,
  Share2,
  Briefcase,
  Users,
  Map,
  Target,
  Eye,
  TrendingUp,
  Award,
  BookOpen,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Compass;
}
