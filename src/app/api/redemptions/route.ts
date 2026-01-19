import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

// Generate unique redemption code
function generateRedemptionCode(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const timestamp = Date.now().toString(36).toUpperCase();
  let randomPart = "";
  for (let i = 0; i < 6; i++) {
    randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `TKR-${timestamp}-${randomPart}`;
}

// GET - Get user redemptions
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    // Admin can view all or specific user, regular user can only view their own
    let whereClause = {};
    if (session.user.role === "ADMIN") {
      if (userId) {
        whereClause = { userId };
      }
    } else {
      whereClause = { userId: session.user.id };
    }

    const redemptions = await prisma.redemption.findMany({
      where: whereClause,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(redemptions);
  } catch (error) {
    console.error("Get redemptions error:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}

// POST - Create new redemption
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { points, description } = body;

    if (!points || points <= 0) {
      return NextResponse.json(
        { message: "Jumlah poin harus lebih dari 0" },
        { status: 400 }
      );
    }

    // Get user's current points
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { points: true },
    });

    if (!user) {
      return NextResponse.json(
        { message: "User tidak ditemukan" },
        { status: 404 }
      );
    }

    if (user.points < points) {
      return NextResponse.json(
        { message: `Poin tidak mencukupi. Poin Anda: ${user.points}` },
        { status: 400 }
      );
    }

    // Generate unique code
    let code = generateRedemptionCode();
    let codeExists = await prisma.redemption.findUnique({ where: { code } });
    while (codeExists) {
      code = generateRedemptionCode();
      codeExists = await prisma.redemption.findUnique({ where: { code } });
    }

    // Create redemption and deduct points in a transaction
    const [redemption] = await prisma.$transaction([
      prisma.redemption.create({
        data: {
          userId: session.user.id,
          points: parseInt(points.toString()),
          code,
          description: description || "Penukaran poin",
          status: "PENDING",
        },
      }),
      prisma.user.update({
        where: { id: session.user.id },
        data: { points: { decrement: parseInt(points.toString()) } },
      }),
    ]);

    return NextResponse.json(redemption, { status: 201 });
  } catch (error) {
    console.error("Create redemption error:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
