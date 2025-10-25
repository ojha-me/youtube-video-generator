import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.scene.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Scene deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error deleting scene:', error);
    return NextResponse.json(
      { error: 'Failed to delete scene' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { text, subtitle, startTime, endTime } = body;

    const updatedScene = await prisma.scene.update({
      where: { id },
      data: {
        text: text?.trim(),
        subtitle: subtitle?.trim() || null,
        startTime: parseFloat(startTime) || 0,
        endTime: parseFloat(endTime) || 0,
      },
    });

    return NextResponse.json({ scene: updatedScene }, { status: 200 });
  } catch (error) {
    console.error('Error updating scene:', error);
    return NextResponse.json(
      { error: 'Failed to update scene' },
      { status: 500 }
    );
  }
}
