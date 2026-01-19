import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const where =
      session.user.role === "ADMIN" ? {} : { userId: session.user.id };

    const transactions = await prisma.transaction.findMany({
      where,
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(transactions);
  } catch (error) {
    console.error("Get transactions error:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { wasteType, weight, notes } = await request.json();

    if (!wasteType || !weight) {
      return NextResponse.json(
        { message: "Jenis sampah dan berat diperlukan" },
        { status: 400 }
      );
    }

    if (weight <= 0) {
      return NextResponse.json(
        { message: "Berat harus lebih dari 0" },
        { status: 400 }
      );
    }

    // Get price from database
    const wastePrice = await prisma.wastePrice.findUnique({
      where: { wasteType },
    });

    if (!wastePrice) {
      return NextResponse.json(
        { message: "Jenis sampah tidak ditemukan dalam database" },
        { status: 400 }
      );
    }

    const points = Math.floor(wastePrice.pricePerKg * weight);

    const transaction = await prisma.transaction.create({
      data: {
        userId: session.user.id,
        wasteType,
        weight,
        points,
        notes: notes || null,
        status: "PENDING",
      },
    });

    return NextResponse.json(
      { message: "Setoran berhasil dicatat", transaction },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create transaction error:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
