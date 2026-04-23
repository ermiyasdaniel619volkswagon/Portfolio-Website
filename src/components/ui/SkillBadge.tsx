import { Badge } from "@/components/ui/badge";

interface SkillBadgeProps {
  name: string;
}

const SkillBadge = ({ name }: SkillBadgeProps) => {
  return (
    <Badge 
      variant="outline" 
      className="px-4 py-2 text-sm font-medium bg-background border-2 hover:border-primary hover:text-primary transition-colors cursor-default"
    >
      {name}
    </Badge>
  );
};

export default SkillBadge;