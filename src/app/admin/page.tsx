import { prisma } from "@/lib/prisma";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Users,
  FileText,
  Coins,
  TrendingUp,
  Calendar,
  Clock,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { formatPoints, formatDate, formatWeight } from "@/lib/utils";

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

export default async function AdminDashboardPage() {
  // Fetch stats
  const totalNasabah = await prisma.user.count({
    where: { role: "NASABAH" },
  });

  const totalTransactions = await prisma.transaction.count();

  const pendingTransactions = await prisma.transaction.count({
    where: { status: "PENDING" },
  });

  const totalPoints = await prisma.user.aggregate({
    where: { role: "NASABAH" },
    _sum: { points: true },
  });

  const totalWeight = await prisma.transaction.aggregate({
    where: { status: "VALIDATED" },
    _sum: { weight: true },
  });

  const upcomingSchedules = await prisma.schedule.count({
    where: {
      date: { gte: new Date() },
      status: "SCHEDULED",
    },
  });

  // Recent transactions
  const recentTransactions = await prisma.transaction.findMany({
    include: {
      user: { select: { name: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  // Recent nasabah
  const recentNasabah = await prisma.user.findMany({
    where: { role: "NASABAH" },
    orderBy: { createdAt: "desc" },
    take: 5,
    select: {
      id: true,
      name: true,
      email: true,
      points: true,
      createdAt: true,
    },
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "VALIDATED":
        return <Badge variant="success">Tervalidasi</Badge>;
      case "PENDING":
        return <Badge variant="warning">Menunggu</Badge>;
      case "REJECTED":
        return <Badge variant="error">Ditolak</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Admin</h1>
        <p className="text-gray-600">Kelola Bank Sampah Desa Penggarutan</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-blue-100">Total Nasabah</p>
              <p className="text-2xl font-bold">{totalNasabah}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Coins className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-green-100">Total Poin</p>
              <p className="text-2xl font-bold">
                {formatPoints(totalPoints._sum.points || 0)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-orange-100">Total Sampah</p>
              <p className="text-2xl font-bold">
                {formatWeight(totalWeight._sum.weight || 0)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-purple-100">Total Transaksi</p>
              <p className="text-2xl font-bold">{totalTransactions}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <Link href="/admin/transaksi">
          <Card
            hover
            className={
              pendingTransactions > 0
                ? "border-2 border-orange-300 bg-orange-50/50"
                : ""
            }
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    pendingTransactions > 0 ? "bg-orange-100" : "bg-gray-100"
                  }`}
                >
                  <Clock
                    className={`w-6 h-6 ${
                      pendingTransactions > 0
                        ? "text-orange-600"
                        : "text-gray-600"
                    }`}
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Transaksi Pending
                  </h3>
                  <p
                    className={`text-sm ${
                      pendingTransactions > 0
                        ? "text-orange-600 font-medium"
                        : "text-gray-500"
                    }`}
                  >
                    {pendingTransactions} menunggu validasi
                  </p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </div>
          </Card>
        </Link>

        <Link href="/admin/jadwal">
          <Card hover>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Jadwal Penjemputan
                  </h3>
                  <p className="text-sm text-gray-500">
                    {upcomingSchedules} jadwal mendatang
                  </p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </div>
          </Card>
        </Link>

        <Link href="/admin/laporan">
          <Card hover>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Laporan</h3>
                  <p className="text-sm text-gray-500">
                    Export laporan bulanan
                  </p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </div>
          </Card>
        </Link>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <Card>
          <CardHeader
            title="Transaksi Terbaru"
            icon={<FileText className="w-5 h-5" />}
            action={
              <Link href="/admin/transaksi">
                <Button variant="ghost" size="sm">
                  Lihat Semua
                </Button>
              </Link>
            }
          />
          <div className="space-y-3">
            {recentTransactions.length > 0 ? (
              recentTransactions.map(
                (tx: {
                  id: string;
                  wasteType: string;
                  weight: number;
                  points: number;
                  status: string;
                  user: { name: string };
                }) => (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">
                        {getWasteIcon(tx.wasteType)}
                      </span>
                      <div>
                        <p className="font-medium text-gray-900">
                          {tx.user.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {tx.wasteType} • {formatWeight(tx.weight)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">
                        +{formatPoints(tx.points)}
                      </p>
                      {getStatusBadge(tx.status)}
                    </div>
                  </div>
                )
              )
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>Belum ada transaksi</p>
              </div>
            )}
          </div>
        </Card>

        {/* Recent Nasabah */}
        <Card>
          <CardHeader
            title="Nasabah Terbaru"
            icon={<Users className="w-5 h-5" />}
            action={
              <Link href="/admin/nasabah">
                <Button variant="ghost" size="sm">
                  Lihat Semua
                </Button>
              </Link>
            }
          />
          <div className="space-y-3">
            {recentNasabah.length > 0 ? (
              recentNasabah.map(
                (user: {
                  id: string;
                  name: string;
                  email: string;
                  points: number;
                  createdAt: Date;
                }) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <Users className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">
                        {formatPoints(user.points)} poin
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatDate(user.createdAt)}
                      </p>
                    </div>
                  </div>
                )
              )
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Users className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>Belum ada nasabah</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
