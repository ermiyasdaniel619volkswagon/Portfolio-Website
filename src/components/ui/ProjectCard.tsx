import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoUrl: string;
  githubUrl: string;
}

const ProjectCard = ({ title, description, image, tags, demoUrl, githubUrl }: ProjectCardProps) => {
  return (
    <Card className="overflow-hidden group border bg-background/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
      <CardHeader className="p-0 overflow-hidden">
        <div className="aspect-video relative overflow-hidden">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
            <a 
              href={demoUrl} 
              className="p-2 bg-white rounded-full text-black hover:bg-primary hover:text-white transition-colors"
              aria-label="View Demo"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
            <a 
              href={githubUrl} 
              className="p-2 bg-white rounded-full text-black hover:bg-primary hover:text-white transition-colors"
              aria-label="View Source"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="font-normal text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm line-clamp-2">
          {description}
        </p>
      </CardContent>
      <CardFooter className="px-6 pb-6 pt-0 flex justify-between">
        <a href={demoUrl} className="text-sm font-semibold text-primary hover:underline flex items-center">
          Live Demo <ExternalLink className="ml-1 w-3 h-3" />
        </a>
      </CardFooter>
    </Card>
  );
};

export default ProjectCard;