import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Project {
  id: string;
  title: string;
  description: string | null;
  context: string | null;
  status: string;
  referenceImages: string[];
  createdAt: string;
  updatedAt: string;
}

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const formattedDate = new Date(project.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <Link href={`/projects/${project.id}`}>
      <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
              {project.description && (
                <CardDescription className="line-clamp-2">
                  {project.description}
                </CardDescription>
              )}
            </div>
            <Badge variant={project.status === 'draft' ? 'secondary' : 'default'}>
              {project.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {project.referenceImages.length > 0 && (
            <div className="mb-4">
              <div className="flex gap-2 overflow-x-auto">
                {project.referenceImages.slice(0, 3).map((image, index) => (
                  <div key={index} className="relative w-20 h-20 shrink-0">
                    <Image
                      src={image}
                      alt={`Reference ${index + 1}`}
                      fill
                      className="object-cover rounded"
                    />
                  </div>
                ))}
                {project.referenceImages.length > 3 && (
                  <div className="w-20 h-20 bg-gray-100 rounded flex items-center justify-center text-sm text-gray-600">
                    +{project.referenceImages.length - 3}
                  </div>
                )}
              </div>
            </div>
          )}
          <div className="text-sm text-gray-500">
            Created {formattedDate}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
