import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await getServerSession(authOptions);
    const { id } = await params;

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { status } = await request.json();

    if (!["VALIDATED", "REJECTED"].includes(status)) {
      return NextResponse.json(
        { message: "Status tidak valid" },
        { status: 400 },
      );
    }

    const transaction = await prisma.transaction.findUnique({
      where: { id },
    });

    if (!transaction) {
      return NextResponse.json(
        { message: "Transaksi tidak ditemukan" },
        { status: 404 },
      );
    }

    // Use transaction to ensure atomicity
    const result = await prisma.$transaction(async (tx) => {
      // Update transaction status
      const updatedTransaction = await tx.transaction.update({
        where: { id },
        data: { status },
      });

      // If validated, add points to user
      if (status === "VALIDATED" && transaction.status === "PENDING") {
        await tx.user.update({
          where: { id: transaction.userId },
          data: {
            points: { increment: transaction.points },
          },
        });
      }

      // If previously validated and now rejected, subtract points
      if (status === "REJECTED" && transaction.status === "VALIDATED") {
        await tx.user.update({
          where: { id: transaction.userId },
          data: {
            points: { decrement: transaction.points },
          },
        });
      }

      return updatedTransaction;
    });

    return NextResponse.json({
      message: `Transaksi berhasil ${
        status === "VALIDATED" ? "divalidasi" : "ditolak"
      }`,
      transaction: result,
    });
  } catch (error) {
    console.error("Update transaction error:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await getServerSession(authOptions);
    const { id } = await params;

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const transaction = await prisma.transaction.findUnique({
      where: { id },
    });

    if (!transaction) {
      return NextResponse.json(
        { message: "Transaksi tidak ditemukan" },
        { status: 404 },
      );
    }

    // If validated, subtract points from user
    if (transaction.status === "VALIDATED") {
      await prisma.user.update({
        where: { id: transaction.userId },
        data: {
          points: { decrement: transaction.points },
        },
      });
    }

    await prisma.transaction.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Transaksi berhasil dihapus" });
  } catch (error) {
    console.error("Delete transaction error:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 },
    );
  }
}
