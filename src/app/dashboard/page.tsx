import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Coins,
  TrendingUp,
  Calendar,
  FileText,
  ArrowRight,
  Clock,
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
  Botol: "🍾",
  "Botol Plastik": "🍶",
  "Botol Kaca": "🍾",
  Kaleng: "🥫",
  Besi: "⚙️",
  Aluminium: "🔧",
  Tembaga: "🪙",
};

const getWasteIcon = (wasteType: string): string => {
  return WASTE_ICONS[wasteType] || "♻️";
};

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) return null;

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      transactions: {
        orderBy: { createdAt: "desc" },
        take: 5,
      },
      schedules: {
        where: {
          date: { gte: new Date() },
          status: "SCHEDULED",
        },
        orderBy: { date: "asc" },
        take: 3,
      },
    },
  });

  if (!user) return null;

  // Get waste prices from database for reference
  const wastePrices = await prisma.wastePrice.findMany({
    orderBy: { wasteType: "asc" },
  });

  // Create a map for quick lookup
  const wastePriceMap = new Map(
    wastePrices.map((wp) => [wp.wasteType, wp.pricePerKg])
  );

  // Calculate stats
  const totalTransactions = await prisma.transaction.count({
    where: { userId: user.id },
  });

  const totalWeight = await prisma.transaction.aggregate({
    where: { userId: user.id, status: "VALIDATED" },
    _sum: { weight: true },
  });

  const pendingTransactions = await prisma.transaction.count({
    where: { userId: user.id, status: "PENDING" },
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
        <h1 className="text-2xl font-bold text-gray-900">
          Selamat Datang, {user.name}! 👋
        </h1>
        <p className="text-gray-600">Pantau tabungan sampah Anda di sini</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Coins className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-green-100">Total Poin</p>
              <p className="text-2xl font-bold">{formatPoints(user.points)}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-orange-100">Total Setoran</p>
              <p className="text-2xl font-bold">{totalTransactions}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Berat</p>
              <p className="text-xl font-bold text-gray-900">
                {formatWeight(totalWeight._sum.weight || 0)}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Menunggu Validasi</p>
              <p className="text-xl font-bold text-gray-900">
                {pendingTransactions}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <Link href="/dashboard/setor">
          <Card
            hover
            className="border-2 border-dashed border-green-300 bg-green-50/50 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center">
                  <FileText className="w-7 h-7 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Setor Sampah</h3>
                  <p className="text-sm text-gray-600">
                    Catat setoran sampah baru
                  </p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-green-600" />
            </div>
          </Card>
        </Link>

        <Link href="/dashboard/jadwal">
          <Card
            hover
            className="border-2 border-dashed border-orange-300 bg-orange-50/50 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center">
                  <Calendar className="w-7 h-7 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Jadwal Penjemputan
                  </h3>
                  <p className="text-sm text-gray-600">
                    Atur jadwal penjemputan sampah
                  </p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-orange-600" />
            </div>
          </Card>
        </Link>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <Card>
          <CardHeader
            title="Riwayat Setoran Terakhir"
            icon={<FileText className="w-5 h-5" />}
            action={
              <Link href="/dashboard/riwayat">
                <Button variant="ghost" size="sm">
                  Lihat Semua
                </Button>
              </Link>
            }
          />
          <div className="space-y-3">
            {user.transactions.length > 0 ? (
              user.transactions.map(
                (tx: {
                  id: string;
                  wasteType: string;
                  weight: number;
                  points: number;
                  status: string;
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
                          {tx.wasteType}
                        </p>
                        <p className="text-sm text-gray-500">
                          {formatWeight(tx.weight)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">
                        +{formatPoints(tx.points)} poin
                      </p>
                      {getStatusBadge(tx.status)}
                    </div>
                  </div>
                )
              )
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>Belum ada setoran</p>
              </div>
            )}
          </div>
        </Card>

        {/* Upcoming Schedules */}
        <Card>
          <CardHeader
            title="Jadwal Penjemputan"
            icon={<Calendar className="w-5 h-5" />}
            action={
              <Link href="/dashboard/jadwal">
                <Button variant="ghost" size="sm">
                  Lihat Semua
                </Button>
              </Link>
            }
          />
          <div className="space-y-3">
            {user.schedules.length > 0 ? (
              user.schedules.map(
                (schedule: {
                  id: string;
                  date: Date;
                  time: string;
                  address: string;
                }) => (
                  <div key={schedule.id} className="p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-gray-900">
                        {formatDate(schedule.date)}
                      </p>
                      <Badge variant="info">{schedule.time}</Badge>
                    </div>
                    <p className="text-sm text-gray-600">{schedule.address}</p>
                  </div>
                )
              )
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>Tidak ada jadwal</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
