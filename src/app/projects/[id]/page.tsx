import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ScenesManager } from '@/components/scenes/ScenesManager';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectDetailsPage({ params }: PageProps) {
  const { id } = await params;

  const project = await prisma.project.findUnique({
    where: { id },
    include: {
      scenes: {
        orderBy: { order: 'asc' },
      },
    },
  });

  console.log(project,"herna lai ho")

  if (!project) {
    notFound();
  }

  const formattedDate = new Date(project.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{project.title}</h1>
          <p className="text-gray-600 mt-2">Created on {formattedDate}</p>
        </div>
        <div className="flex gap-4">
          <Badge variant={project.status === 'draft' ? 'secondary' : 'default'}>
            {project.status}
          </Badge>
          <Button>Generate Narration</Button>
          <Link href="/">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        </div>
      </div>

      {/* Project Details */}
      <Card>
        <CardHeader>
          <CardTitle>Project Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {project.description && (
            <div>
              <h3 className="font-semibold">Description</h3>
              <p className="text-gray-700">{project.description}</p>
            </div>
          )}
          {project.context && (
            <div>
              <h3 className="font-semibold">Context</h3>
              <p className="text-gray-700">{project.context}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Scenes */}
      {project.scenes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Story Scenes</CardTitle>
            <CardDescription>
              Generated narration segments with timestamps
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScenesManager projectId={id} scenes={project.scenes} />
          </CardContent>
        </Card>
      )}

      {project.scenes.length === 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Story Scenes</CardTitle>
            <CardDescription>
              Generated narration segments with timestamps
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">No scenes generated yet.</p>
              <ScenesManager projectId={id} scenes={[]} />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
