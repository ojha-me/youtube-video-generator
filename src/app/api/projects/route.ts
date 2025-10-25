import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { generateStory } from "@/lib/story"; 

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        scenes: {
          orderBy: { order: "asc" },
        },
      },
    });

    return NextResponse.json({ projects }, { status: 200 });
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}


export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, context } = body;

    if (!title || typeof title !== "string" || title.trim() === "") {
      return NextResponse.json(
        { error: "Title is required and must be a non-empty string" },
        { status: 400 }
      );
    }

    const storyInput = context ? `${title}. Context: ${context}` : title;
    const storySegments = await generateStory(storyInput) || '';

    console.log(storySegments,"testing the segments.")

    let parsedSegments;
    try {
      parsedSegments = JSON.parse(storySegments);
    } catch (e) {
      console.error("Failed to parse story segments:", e);
      parsedSegments = null;
    }

    const project = await prisma.project.create({
      data: {
        title: title.trim(),
        description: description?.trim() || null,
        context: context?.trim() || null,
        status: "generated",
        userId: null, 
      },
    });

    if (Array.isArray(parsedSegments)) {
      await prisma.$transaction(
        parsedSegments.map((segment: any, index: number) =>
          prisma.scene.create({
            data: {
              order: index,
              text: segment.text,
              subtitle: segment.tone,
              startTime: parseFloat(segment.timestamp.split("-")[0]) || 0,
              endTime: parseFloat(segment.timestamp.split("-")[1]) || 0,
              projectId: project.id,
            },
          })
        )
      );
    }

    const projectWithScenes = await prisma.project.findUnique({
      where: { id: project.id },
      include: { scenes: { orderBy: { order: "asc" } } },
    });

    return NextResponse.json(
      { message: "Story generated successfully", project: projectWithScenes },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error generating story:", error);
    return NextResponse.json(
      { error: "Failed to generate story" },
      { status: 500 }
    );
  }
}
