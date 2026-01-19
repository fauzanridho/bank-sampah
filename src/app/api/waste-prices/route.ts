import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

// GET - Get all waste prices
export async function GET() {
  try {
    const wastePrices = await prisma.wastePrice.findMany({
      orderBy: { wasteType: "asc" },
    });

    return NextResponse.json(wastePrices);
  } catch (error) {
    console.error("Get waste prices error:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}

// POST - Create or update waste price
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { wasteType, pricePerKg } = body;

    if (!wasteType || pricePerKg === undefined) {
      return NextResponse.json(
        { message: "Jenis sampah dan harga per kg wajib diisi" },
        { status: 400 }
      );
    }

    // Upsert - create if not exists, update if exists
    const wastePrice = await prisma.wastePrice.upsert({
      where: { wasteType },
      update: { pricePerKg: parseInt(pricePerKg) },
      create: {
        wasteType,
        pricePerKg: parseInt(pricePerKg),
      },
    });

    return NextResponse.json(wastePrice, { status: 201 });
  } catch (error) {
    console.error("Create waste price error:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
