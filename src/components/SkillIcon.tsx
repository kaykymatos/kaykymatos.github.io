import {
  Brain,
  Code2,
  Database,
  MessagesSquare,
  Puzzle,
  Users,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import {
  SiAngular,
  SiBootstrap,
  SiDocker,
  SiDotnet,
  SiGit,
  SiNodedotjs,
  SiRabbitmq,
  SiReact,
  SiRedis,
} from "react-icons/si";

const brandIconMap = {
  react: SiReact,
  reacttypescript: SiReact,
  angular: SiAngular,
  angulartypescript: SiAngular,
  bootstrap: SiBootstrap,
  git: SiGit,
  docker: SiDocker,
  redis: SiRedis,
  rabbitmq: SiRabbitmq,
  node: SiNodedotjs,
  dotnet: SiDotnet,
};

const brandColors: Record<keyof typeof brandIconMap, string> = {
  react: "#61DAFB",
  reacttypescript: "#61DAFB",
  angular: "#DD0031",
  angulartypescript: "#DD0031",
  bootstrap: "#7952B3",
  git: "#F05032",
  docker: "#2496ED",
  redis: "#DC382D",
  rabbitmq: "#FF6600",
  node: "#5FA04E",
  dotnet: "#512BD4",
};

const iconMap = {
  teamwork: Users,
  trabalhoemequipe: Users,
  communication: MessagesSquare,
  comunicacao: MessagesSquare,
  problemsolving: Puzzle,
  resolucaodeproblemas: Puzzle,
  c: Code2,
  csharp: Code2,
  java: Code2,
  entityframework: Database,
  agentesdeia: Brain,
  microsoftfoundry: Brain,
  default: Code2,
};

interface SkillIconProps {
  name: string;
  className?: string;
}

export const SkillIcon = ({ name, className = "" }: SkillIconProps) => {
  const iconKey = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z]/g, "");

  if (iconKey === "github") {
    return <FaGithub size={20} className={`${className} shrink-0`} aria-hidden="true" />;
  }

  const BrandIcon = brandIconMap[iconKey as keyof typeof brandIconMap];
  if (BrandIcon) {
    return (
      <BrandIcon
        size={20}
        className="shrink-0"
        style={{ color: brandColors[iconKey as keyof typeof brandIconMap] }}
        aria-hidden="true"
      />
    );
  }

  const Icon = iconMap[iconKey as keyof typeof iconMap] || iconMap.default;

  return <Icon className={`${className} shrink-0`} size={20} aria-hidden="true" />;
};
