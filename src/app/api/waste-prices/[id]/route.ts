import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

// GET - Get single waste price
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const wastePrice = await prisma.wastePrice.findUnique({
      where: { id },
    });

    if (!wastePrice) {
      return NextResponse.json(
        { message: "Harga sampah tidak ditemukan" },
        { status: 404 }
      );
    }

    return NextResponse.json(wastePrice);
  } catch (error) {
    console.error("Get waste price error:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}

// PUT - Update waste price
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
    const { wasteType, pricePerKg } = body;

    const existingPrice = await prisma.wastePrice.findUnique({
      where: { id },
    });

    if (!existingPrice) {
      return NextResponse.json(
        { message: "Harga sampah tidak ditemukan" },
        { status: 404 }
      );
    }

    // Check if wasteType already exists for another record
    if (wasteType && wasteType !== existingPrice.wasteType) {
      const duplicateType = await prisma.wastePrice.findUnique({
        where: { wasteType },
      });

      if (duplicateType) {
        return NextResponse.json(
          { message: "Jenis sampah sudah ada" },
          { status: 400 }
        );
      }
    }

    const wastePrice = await prisma.wastePrice.update({
      where: { id },
      data: {
        wasteType: wasteType || existingPrice.wasteType,
        pricePerKg:
          pricePerKg !== undefined
            ? parseInt(pricePerKg)
            : existingPrice.pricePerKg,
      },
    });

    return NextResponse.json(wastePrice);
  } catch (error) {
    console.error("Update waste price error:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}

// DELETE - Delete waste price
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const existingPrice = await prisma.wastePrice.findUnique({
      where: { id },
    });

    if (!existingPrice) {
      return NextResponse.json(
        { message: "Harga sampah tidak ditemukan" },
        { status: 404 }
      );
    }

    // Check if waste type is being used in transactions
    const usedInTransactions = await prisma.transaction.findFirst({
      where: { wasteType: existingPrice.wasteType },
    });

    if (usedInTransactions) {
      return NextResponse.json(
        {
          message:
            "Jenis sampah tidak dapat dihapus karena sudah digunakan dalam transaksi",
        },
        { status: 400 }
      );
    }

    await prisma.wastePrice.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Harga sampah berhasil dihapus" });
  } catch (error) {
    console.error("Delete waste price error:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
