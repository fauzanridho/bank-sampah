"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  FileText,
  Download,
  Calendar,
  TrendingUp,
  Users,
  Coins,
} from "lucide-react";
import { formatPoints, formatWeight } from "@/lib/utils";

// Icons for waste types
const WASTE_ICONS: Record<string, string> = {
  Plastik: "🧴",
  Kertas: "📄",
  Logam: "🔩",
  Kaca: "🪟",
  Organik: "🍂",
  Elektronik: "📱",
  Kardus: "📦",
  "Botol Plastik": "🍶",
  "Botol Kaca": "🍾",
  Besi: "⚙️",
  Aluminium: "🔧",
};

const getWasteIcon = (wasteType: string): string => {
  return WASTE_ICONS[wasteType] || "♻️";
};

interface ReportData {
  totalNasabah: number;
  totalTransactions: number;
  totalWeight: number;
  totalPoints: number;
  wasteBreakdown: {
    wasteType: string;
    count: number;
    totalWeight: number;
    totalPoints: number;
  }[];
  monthlyData: {
    month: string;
    transactions: number;
    weight: number;
    points: number;
  }[];
}

export default function LaporanPage() {
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
      2,
      "0"
    )}`;
  });
  const [exportLoading, setExportLoading] = useState<string | null>(null);

  const fetchReport = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/reports?month=${month}`);
      const data = await res.json();
      setReportData(data);
    } catch (error) {
      console.error("Failed to fetch report:", error);
    } finally {
      setIsLoading(false);
    }
  }, [month]);

  useEffect(() => {
    fetchReport();
  }, [fetchReport]);

  const handleExport = async (format: "pdf" | "excel") => {
    setExportLoading(format);
    try {
      const res = await fetch(
        `/api/reports/export?month=${month}&format=${format}`
      );
      const blob = await res.blob();

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `laporan-bank-sampah-${month}.${
        format === "pdf" ? "pdf" : "xlsx"
      }`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error("Export failed:", error);
    } finally {
      setExportLoading(null);
    }
  };

  if (isLoading) {
    return (
      <div className="p-4 md:p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          <div className="grid grid-cols-2 gap-4">
            <div className="h-32 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Laporan</h1>
          <p className="text-gray-600">Laporan aktivitas Bank Sampah</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-500" />
            <input
              type="month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => handleExport("excel")}
            isLoading={exportLoading === "excel"}
          >
            <Download className="w-4 h-4 mr-2" />
            Excel
          </Button>
          <Button
            variant="primary"
            onClick={() => handleExport("pdf")}
            isLoading={exportLoading === "pdf"}
          >
            <Download className="w-4 h-4 mr-2" />
            PDF
          </Button>
        </div>
      </div>

      {reportData && (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Nasabah</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {reportData.totalNasabah}
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Transaksi</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {reportData.totalTransactions}
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Sampah</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatWeight(reportData.totalWeight)}
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Coins className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Poin</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatPoints(reportData.totalPoints)}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Waste Breakdown */}
          <Card className="mb-6">
            <CardHeader
              title="Breakdown per Jenis Sampah"
              icon={<FileText className="w-5 h-5" />}
            />
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-600">
                      Jenis
                    </th>
                    <th className="text-center py-3 px-4 font-medium text-gray-600">
                      Transaksi
                    </th>
                    <th className="text-center py-3 px-4 font-medium text-gray-600">
                      Total Berat
                    </th>
                    <th className="text-center py-3 px-4 font-medium text-gray-600">
                      Total Poin
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.wasteBreakdown.map((item) => (
                    <tr
                      key={item.wasteType}
                      className="border-b border-gray-100"
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">
                            {getWasteIcon(item.wasteType)}
                          </span>
                          <span className="font-medium">{item.wasteType}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center">{item.count}</td>
                      <td className="py-3 px-4 text-center">
                        {formatWeight(item.totalWeight)}
                      </td>
                      <td className="py-3 px-4 text-center text-green-600 font-medium">
                        {formatPoints(item.totalPoints)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Monthly Trend */}
          <Card>
            <CardHeader
              title="Trend Bulanan (6 Bulan Terakhir)"
              icon={<TrendingUp className="w-5 h-5" />}
            />
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-600">
                      Bulan
                    </th>
                    <th className="text-center py-3 px-4 font-medium text-gray-600">
                      Transaksi
                    </th>
                    <th className="text-center py-3 px-4 font-medium text-gray-600">
                      Berat
                    </th>
                    <th className="text-center py-3 px-4 font-medium text-gray-600">
                      Poin
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.monthlyData.map((item) => (
                    <tr key={item.month} className="border-b border-gray-100">
                      <td className="py-3 px-4 font-medium">{item.month}</td>
                      <td className="py-3 px-4 text-center">
                        {item.transactions}
                      </td>
                      <td className="py-3 px-4 text-center">
                        {formatWeight(item.weight)}
                      </td>
                      <td className="py-3 px-4 text-center text-green-600 font-medium">
                        {formatPoints(item.points)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
