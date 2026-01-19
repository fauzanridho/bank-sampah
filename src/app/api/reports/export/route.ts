import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const monthParam = searchParams.get("month");
    const format = searchParams.get("format") || "excel";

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

    // Get transactions
    const transactions = await prisma.transaction.findMany({
      where: {
        status: "VALIDATED",
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
      include: {
        user: {
          select: { name: true, email: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const monthName = startDate.toLocaleDateString("id-ID", {
      month: "long",
      year: "numeric",
    });

    if (format === "excel") {
      // Create Excel
      const data = transactions.map(
        (
          tx: {
            createdAt: Date;
            user: { name: string; email: string };
            wasteType: string;
            weight: number;
            points: number;
          },
          index: number
        ) => ({
          No: index + 1,
          Tanggal: new Date(tx.createdAt).toLocaleDateString("id-ID"),
          Nasabah: tx.user.name,
          Email: tx.user.email,
          "Jenis Sampah": tx.wasteType,
          "Berat (kg)": tx.weight,
          Poin: tx.points,
        })
      );

      // Add summary row
      const totalWeight = transactions.reduce(
        (sum: number, tx: { weight: number }) => sum + tx.weight,
        0
      );
      const totalPoints = transactions.reduce(
        (sum: number, tx: { points: number }) => sum + tx.points,
        0
      );

      data.push({
        No: 0,
        Tanggal: "",
        Nasabah: "TOTAL",
        Email: "",
        "Jenis Sampah": "",
        "Berat (kg)": totalWeight,
        Poin: totalPoints,
      });

      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, `Laporan ${monthName}`);

      const buffer = XLSX.write(wb, { type: "buffer", bookType: "xlsx" });

      return new NextResponse(buffer, {
        headers: {
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "Content-Disposition": `attachment; filename="laporan-bank-sampah-${monthParam}.xlsx"`,
        },
      });
    } else {
      // Create PDF
      const doc = new jsPDF();

      // Title
      doc.setFontSize(18);
      doc.text("LAPORAN BANK SAMPAH", 105, 20, { align: "center" });
      doc.setFontSize(14);
      doc.text("Desa Penggarutan, Bumiayu, Brebes", 105, 28, {
        align: "center",
      });
      doc.setFontSize(12);
      doc.text(`Periode: ${monthName}`, 105, 36, { align: "center" });

      // Summary
      const totalWeight = transactions.reduce(
        (sum: number, tx: { weight: number }) => sum + tx.weight,
        0
      );
      const totalPoints = transactions.reduce(
        (sum: number, tx: { points: number }) => sum + tx.points,
        0
      );

      doc.setFontSize(11);
      doc.text(`Total Transaksi: ${transactions.length}`, 14, 50);
      doc.text(`Total Berat: ${totalWeight.toFixed(2)} kg`, 14, 58);
      doc.text(`Total Poin: ${totalPoints.toLocaleString("id-ID")}`, 14, 66);

      // Table
      const tableData = transactions.map(
        (
          tx: {
            createdAt: Date;
            user: { name: string };
            wasteType: string;
            weight: number;
            points: number;
          },
          index: number
        ) => [
          index + 1,
          new Date(tx.createdAt).toLocaleDateString("id-ID"),
          tx.user.name,
          tx.wasteType,
          `${tx.weight} kg`,
          tx.points.toLocaleString("id-ID"),
        ]
      );

      autoTable(doc, {
        head: [["No", "Tanggal", "Nasabah", "Jenis", "Berat", "Poin"]],
        body: tableData,
        startY: 75,
        theme: "striped",
        headStyles: { fillColor: [22, 163, 74] },
        styles: { fontSize: 9 },
      });

      // Footer
      const pageCount = doc.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.text(
          `Halaman ${i} dari ${pageCount}`,
          105,
          doc.internal.pageSize.height - 10,
          { align: "center" }
        );
      }

      const pdfBuffer = Buffer.from(doc.output("arraybuffer"));

      return new NextResponse(pdfBuffer, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="laporan-bank-sampah-${monthParam}.pdf"`,
        },
      });
    }
  } catch (error) {
    console.error("Export report error:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
