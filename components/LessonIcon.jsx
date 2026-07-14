import {
  Sparkles,
  Tags,
  Type,
  List,
  Link2,
  ClipboardList,
  Target,
  Droplet,
  Box,
  LayoutGrid,
  Move,
  Code2,
} from "lucide-react";

const ICONS = {
  sparkles: Sparkles,
  tags: Tags,
  text: Type,
  list: List,
  link: Link2,
  form: ClipboardList,
  target: Target,
  droplet: Droplet,
  box: Box,
  layout: LayoutGrid,
  move: Move,
  code: Code2,
};

export default function LessonIcon({ icon, ...props }) {
  const Icon = ICONS[icon] || Code2;
  return <Icon {...props} />;
}
