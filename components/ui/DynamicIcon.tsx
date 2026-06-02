import {
  Code2,
  Database,
  Cpu,
  Globe,
  Layers,
  BookOpen,
  Braces,
  Atom,
  Terminal,
  GitBranch,
  Palette,
  LineChart,
  type LucideProps,
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  Code2,
  Database,
  Cpu,
  Globe,
  Layers,
  BookOpen,
  Braces,
  Atom,
  Terminal,
  GitBranch,
  Palette,
  LineChart,
};

interface DynamicIconProps extends LucideProps {
  name: string;
}

export default function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const IconComponent = iconMap[name] ?? BookOpen;
  return <IconComponent {...props} />;
}
