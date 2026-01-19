import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

// GET - Get single redemption
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const redemption = await prisma.redemption.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!redemption) {
      return NextResponse.json(
        { message: "Penukaran tidak ditemukan" },
        { status: 404 }
      );
    }

    // Check if user can view this redemption
    if (
      session.user.role !== "ADMIN" &&
      redemption.userId !== session.user.id
    ) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    return NextResponse.json(redemption);
  } catch (error) {
    console.error("Get redemption error:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}

// PUT - Update redemption status (admin only)
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    if (!status || !["PENDING", "COMPLETED", "CANCELLED"].includes(status)) {
      return NextResponse.json(
        { message: "Status tidak valid" },
        { status: 400 }
      );
    }

    const existingRedemption = await prisma.redemption.findUnique({
      where: { id },
    });

    if (!existingRedemption) {
      return NextResponse.json(
        { message: "Penukaran tidak ditemukan" },
        { status: 404 }
      );
    }

    // If cancelling, refund the points
    if (status === "CANCELLED" && existingRedemption.status !== "CANCELLED") {
      const [redemption] = await prisma.$transaction([
        prisma.redemption.update({
          where: { id },
          data: { status },
        }),
        prisma.user.update({
          where: { id: existingRedemption.userId },
          data: { points: { increment: existingRedemption.points } },
        }),
      ]);

      return NextResponse.json(redemption);
    }

    const redemption = await prisma.redemption.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json(redemption);
  } catch (error) {
    console.error("Update redemption error:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
