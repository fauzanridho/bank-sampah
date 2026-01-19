import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { FileText } from "lucide-react";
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

export default async function RiwayatPage() {
  const session = await getServerSession(authOptions);

  if (!session) return null;

  const transactions = await prisma.transaction.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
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
        <h1 className="text-2xl font-bold text-gray-900">Riwayat Setoran</h1>
        <p className="text-gray-600">Daftar semua setoran sampah Anda</p>
      </div>

      <Card>
        <CardHeader
          title={`Total ${transactions.length} Setoran`}
          icon={<FileText className="w-5 h-5" />}
        />

        {transactions.length > 0 ? (
          <div className="space-y-3">
            {transactions.map(
              (tx: {
                id: string;
                wasteType: string;
                weight: number;
                points: number;
                status: string;
                createdAt: Date;
              }) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">
                      {getWasteIcon(tx.wasteType)}
                    </span>
                    <div>
                      <p className="font-medium text-gray-900">
                        {tx.wasteType}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatWeight(tx.weight)}
                      </p>
                      <p className="text-xs text-gray-400">
                        {formatDate(tx.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-semibold ${
                        tx.status === "VALIDATED"
                          ? "text-green-600"
                          : "text-gray-500"
                      }`}
                    >
                      {tx.status === "VALIDATED" ? "+" : ""}
                      {formatPoints(tx.points)} poin
                    </p>
                    <div className="mt-1">{getStatusBadge(tx.status)}</div>
                  </div>
                </div>
              )
            )}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            <FileText className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-lg font-medium">Belum ada setoran</p>
            <p className="text-sm">
              Mulai setor sampah untuk mendapatkan poin!
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
