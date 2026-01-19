import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const monthParam = searchParams.get("month");

    // Parse month parameter
    let startDate: Date;
    let endDate: Date;

    if (monthParam) {
      const [year, month] = monthParam.split("-").map(Number);
      startDate = new Date(year, month - 1, 1);
      endDate = new Date(year, month, 0, 23, 59, 59);
    } else {
      const now = new Date();
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
    }

    // Total Nasabah
    const totalNasabah = await prisma.user.count({
      where: { role: "NASABAH" },
    });

    // Transactions in period
    const transactions = await prisma.transaction.findMany({
      where: {
        status: "VALIDATED",
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
    });

    const totalTransactions = transactions.length;
    const totalWeight = transactions.reduce(
      (sum: number, tx: { weight: number }) => sum + tx.weight,
      0
    );
    const totalPoints = transactions.reduce(
      (sum: number, tx: { points: number }) => sum + tx.points,
      0
    );

    // Waste breakdown
    const wasteTypes = [
      "PLASTIK",
      "KERTAS",
      "LOGAM",
      "KACA",
      "ORGANIK",
      "ELEKTRONIK",
    ];
    const wasteBreakdown = wasteTypes
      .map((wasteType) => {
        const filtered = transactions.filter(
          (tx: { wasteType: string }) => tx.wasteType === wasteType
        );
        return {
          wasteType,
          count: filtered.length,
          totalWeight: filtered.reduce(
            (sum: number, tx: { weight: number }) => sum + tx.weight,
            0
          ),
          totalPoints: filtered.reduce(
            (sum: number, tx: { points: number }) => sum + tx.points,
            0
          ),
        };
      })
      .filter((item) => item.count > 0);

    // Monthly data (last 6 months)
    const monthlyData = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
      const monthEnd = new Date(
        date.getFullYear(),
        date.getMonth() + 1,
        0,
        23,
        59,
        59
      );

      const monthTransactions = await prisma.transaction.findMany({
        where: {
          status: "VALIDATED",
          createdAt: {
            gte: monthStart,
            lte: monthEnd,
          },
        },
      });

      monthlyData.push({
        month: monthStart.toLocaleDateString("id-ID", {
          month: "long",
          year: "numeric",
        }),
        transactions: monthTransactions.length,
        weight: monthTransactions.reduce(
          (sum: number, tx: { weight: number }) => sum + tx.weight,
          0
        ),
        points: monthTransactions.reduce(
          (sum: number, tx: { points: number }) => sum + tx.points,
          0
        ),
      });
    }

    return NextResponse.json({
      totalNasabah,
      totalTransactions,
      totalWeight,
      totalPoints,
      wasteBreakdown,
      monthlyData,
    });
  } catch (error) {
    console.error("Get report error:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
