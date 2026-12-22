import {
  MessageSquare,
  PenLine,
  Image,
  Video,
  Code2,
  Zap,
  BookOpen,
  Palette,
  AudioLines,
  GraduationCap,
  Megaphone,
  Workflow,
  Sparkles,
} from 'lucide-react';

const ICON_MAP = {
  MessageSquare,
  PenLine,
  Image,
  Video,
  Code2,
  Zap,
  BookOpen,
  Palette,
  AudioLines,
  GraduationCap,
  Megaphone,
  Workflow,
};

export default function CategoryIcon({ name, className = 'w-5 h-5', strokeWidth = 1.75 }) {
  const IconComponent = ICON_MAP[name] || Sparkles;
  return <IconComponent className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
