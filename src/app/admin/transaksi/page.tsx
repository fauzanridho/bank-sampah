"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FileText, Check, X, Clock } from "lucide-react";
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

interface Transaction {
  id: string;
  userId: string;
  wasteType: string;
  weight: number;
  points: number;
  status: string;
  notes: string | null;
  createdAt: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export default function TransaksiPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<string>("ALL");
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchTransactions = useCallback(async () => {
    try {
      const res = await fetch("/api/transactions");
      const data = await res.json();
      setTransactions(data);
    } catch (error) {
      console.error("Failed to fetch transactions:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const handleValidate = async (
    id: string,
    status: "VALIDATED" | "REJECTED"
  ) => {
    setActionLoading(id);
    try {
      const res = await fetch(`/api/transactions/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (res.ok) {
        fetchTransactions();
      }
    } catch (error) {
      console.error("Failed to update transaction:", error);
    } finally {
      setActionLoading(null);
    }
  };

  const filteredTransactions =
    filter === "ALL"
      ? transactions
      : transactions.filter((tx) => tx.status === filter);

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

  if (isLoading) {
    return (
      <div className="p-4 md:p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Kelola Transaksi</h1>
        <p className="text-gray-600">Validasi setoran sampah dari nasabah</p>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { value: "ALL", label: "Semua" },
          { value: "PENDING", label: "Menunggu" },
          { value: "VALIDATED", label: "Tervalidasi" },
          { value: "REJECTED", label: "Ditolak" },
        ].map((item) => (
          <button
            key={item.value}
            onClick={() => setFilter(item.value)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === item.value
                ? "bg-green-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {item.label}
            {item.value === "PENDING" &&
              transactions.filter((tx) => tx.status === "PENDING").length >
                0 && (
                <span className="ml-2 bg-orange-500 text-white px-2 py-0.5 rounded-full text-xs">
                  {transactions.filter((tx) => tx.status === "PENDING").length}
                </span>
              )}
          </button>
        ))}
      </div>

      <Card>
        <CardHeader
          title={`${filteredTransactions.length} Transaksi`}
          icon={<FileText className="w-5 h-5" />}
        />

        {filteredTransactions.length > 0 ? (
          <div className="space-y-4">
            {filteredTransactions.map((tx) => (
              <div key={tx.id} className="p-4 bg-gray-50 rounded-xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">
                      {getWasteIcon(tx.wasteType)}
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {tx.user.name}
                      </p>
                      <p className="text-sm text-gray-500">{tx.user.email}</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        <span className="text-sm text-gray-600">
                          {tx.wasteType} • {formatWeight(tx.weight)}
                        </span>
                        <span className="text-sm text-gray-400">
                          {formatDate(tx.createdAt)}
                        </span>
                      </div>
                      {tx.notes && (
                        <p className="text-sm text-gray-500 mt-1 italic">
                          &quot;{tx.notes}&quot;
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xl font-bold text-green-600">
                        +{formatPoints(tx.points)} poin
                      </p>
                      <div className="mt-1">{getStatusBadge(tx.status)}</div>
                    </div>

                    {tx.status === "PENDING" && (
                      <div className="flex gap-2">
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleValidate(tx.id, "VALIDATED")}
                          isLoading={actionLoading === tx.id}
                          disabled={actionLoading === tx.id}
                        >
                          <Check className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleValidate(tx.id, "REJECTED")}
                          isLoading={actionLoading === tx.id}
                          disabled={actionLoading === tx.id}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            <Clock className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-lg font-medium">Tidak ada transaksi</p>
            <p className="text-sm">
              Transaksi dengan filter ini tidak ditemukan
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
