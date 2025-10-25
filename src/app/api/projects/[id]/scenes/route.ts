import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { text, subtitle, startTime, endTime } = body;

    // Get the max order for the project
    const maxOrder = await prisma.scene.findFirst({
      where: { projectId: id },
      orderBy: { order: 'desc' },
      select: { order: true },
    });

    const newOrder = (maxOrder?.order || 0) + 1;

    const newScene = await prisma.scene.create({
      data: {
        order: newOrder,
        text: text?.trim(),
        subtitle: subtitle?.trim() || null,
        startTime: parseFloat(startTime) || 0,
        endTime: parseFloat(endTime) || 0,
        projectId: id,
      },
    });

    return NextResponse.json({ scene: newScene }, { status: 201 });
  } catch (error) {
    console.error('Error creating scene:', error);
    return NextResponse.json(
      { error: 'Failed to create scene' },
      { status: 500 }
    );
  }
}
