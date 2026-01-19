import { prisma } from "@/lib/prisma";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Users, Coins, Mail, Phone } from "lucide-react";
import { formatPoints, formatDate } from "@/lib/utils";
import Link from "next/link";

export default async function NasabahPage() {
  const nasabah = await prisma.user.findMany({
    where: { role: "NASABAH" },
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: { transactions: true },
      },
    },
  });

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Kelola Nasabah</h1>
        <p className="text-gray-600">Daftar semua nasabah Bank Sampah</p>
      </div>

      <Card>
        <CardHeader
          title={`Total ${nasabah.length} Nasabah`}
          icon={<Users className="w-5 h-5" />}
        />

        {nasabah.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-600">
                    Nasabah
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600 hidden md:table-cell">
                    Kontak
                  </th>
                  <th className="text-center py-3 px-4 font-medium text-gray-600">
                    Poin
                  </th>
                  <th className="text-center py-3 px-4 font-medium text-gray-600 hidden sm:table-cell">
                    Transaksi
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600 hidden lg:table-cell">
                    Terdaftar
                  </th>
                  <th className="text-center py-3 px-4 font-medium text-gray-600">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {nasabah.map(
                  (user: {
                    id: string;
                    name: string;
                    email: string;
                    phone: string | null;
                    points: number;
                    createdAt: Date;
                    _count: { transactions: number };
                  }) => (
                    <tr
                      key={user.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <Users className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {user.name}
                            </p>
                            <p className="text-sm text-gray-500 md:hidden">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 hidden md:table-cell">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Mail className="w-4 h-4" />
                            {user.email}
                          </div>
                          {user.phone && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Phone className="w-4 h-4" />
                              {user.phone}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <div className="inline-flex items-center gap-1 text-green-600 font-semibold">
                          <Coins className="w-4 h-4" />
                          {formatPoints(user.points)}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center hidden sm:table-cell">
                        <Badge variant="info">
                          {user._count.transactions} transaksi
                        </Badge>
                      </td>
                      <td className="py-4 px-4 hidden lg:table-cell text-sm text-gray-500">
                        {formatDate(user.createdAt)}
                      </td>
                      <td className="py-4 px-4 text-center">
                        <Link
                          href={`/admin/nasabah/${user.id}`}
                          className="text-green-600 hover:text-green-700 text-sm font-medium"
                        >
                          Detail
                        </Link>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-lg font-medium">Belum ada nasabah</p>
            <p className="text-sm">
              Nasabah yang mendaftar akan muncul di sini
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
