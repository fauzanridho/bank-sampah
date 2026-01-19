"use client";

import { useState, useEffect, ChangeEvent, useCallback } from "react";
import { useSession } from "next-auth/react";
import { Gift, Copy, Check, Clock, X, AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";

interface Redemption {
  id: string;
  points: number;
  code: string;
  status: "PENDING" | "COMPLETED" | "CANCELLED";
  description: string;
  createdAt: string;
}

export default function TukarPoinPage() {
  const { data: session, update } = useSession();
  const [redemptions, setRedemptions] = useState<Redemption[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [userPoints, setUserPoints] = useState<number>(0);

  // Form states
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    points: "",
    description: "",
  });
  const [newRedemption, setNewRedemption] = useState<Redemption | null>(null);

  const fetchUserPoints = useCallback(async () => {
    try {
      const res = await fetch("/api/users/profile");
      if (res.ok) {
        const data = await res.json();
        setUserPoints(data.points || 0);
      }
    } catch (error) {
      console.error("Fetch user points error:", error);
    }
  }, []);

  const fetchRedemptions = useCallback(async () => {
    try {
      const res = await fetch("/api/redemptions");
      if (res.ok) {
        const data = await res.json();
        setRedemptions(data);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setError("Gagal memuat riwayat penukaran");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRedemptions();
    fetchUserPoints();
  }, [fetchRedemptions, fetchUserPoints]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    const points = parseInt(formData.points);
    if (!points || points <= 0) {
      setError("Masukkan jumlah poin yang valid");
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/redemptions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          points,
          description: formData.description || "Penukaran poin",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Gagal menukar poin");
      }

      setNewRedemption(data);
      setSuccess("Penukaran poin berhasil! Simpan kode berikut:");
      setFormData({ points: "", description: "" });
      setShowForm(false);
      fetchRedemptions();
      fetchUserPoints();

      // Update session to reflect new point balance
      update();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setSubmitting(false);
    }
  };

  const copyToClipboard = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PENDING":
        return <Badge variant="warning">Menunggu</Badge>;
      case "COMPLETED":
        return <Badge variant="success">Selesai</Badge>;
      case "CANCELLED":
        return <Badge variant="error">Dibatalkan</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "PENDING":
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case "COMPLETED":
        return <Check className="w-5 h-5 text-green-500" />;
      case "CANCELLED":
        return <X className="w-5 h-5 text-red-500" />;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header with Points */}
      <Card className="p-6 bg-linear-to-r from-orange-500 to-orange-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Tukar Poin</h1>
            <p className="opacity-90">
              Tukarkan poin Anda dengan hadiah menarik
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-90">Poin Anda</p>
            <p className="text-3xl font-bold">{userPoints.toLocaleString()}</p>
          </div>
        </div>
      </Card>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          {error}
        </div>
      )}

      {success && newRedemption && (
        <Card className="p-6 border-2 border-green-500 bg-green-50">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full">
              <Gift className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-green-800">
                {success}
              </h3>
              <p className="text-sm text-green-600 mt-1">
                Tunjukkan kode ini kepada petugas untuk menukar hadiah
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <p className="text-sm text-gray-500 mb-2">Kode Penukaran</p>
              <div className="flex items-center justify-center gap-3">
                <code className="text-2xl font-mono font-bold text-gray-900 tracking-wider">
                  {newRedemption.code}
                </code>
                <button
                  onClick={() => copyToClipboard(newRedemption.code)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Salin kode"
                >
                  {copiedCode === newRedemption.code ? (
                    <Check className="w-5 h-5 text-green-600" />
                  ) : (
                    <Copy className="w-5 h-5 text-gray-600" />
                  )}
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Poin ditukar:{" "}
                <strong>{newRedemption.points.toLocaleString()}</strong>
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setNewRedemption(null);
                setSuccess("");
              }}
            >
              Tutup
            </Button>
          </div>
        </Card>
      )}

      {/* Redemption Form */}
      {!showForm && !newRedemption ? (
        <Card className="p-6">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full">
              <Gift className="w-8 h-8 text-orange-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Ingin menukar poin?
              </h2>
              <p className="text-gray-600">
                Tukarkan poin Anda dan dapatkan kode penukaran untuk mengklaim
                hadiah
              </p>
            </div>
            {userPoints > 0 ? (
              <Button onClick={() => setShowForm(true)}>
                <Gift className="w-4 h-4 mr-2" />
                Tukar Poin Sekarang
              </Button>
            ) : (
              <div className="p-4 bg-yellow-50 rounded-lg">
                <p className="text-yellow-800">
                  Anda belum memiliki poin untuk ditukar. Setor sampah untuk
                  mendapatkan poin!
                </p>
              </div>
            )}
          </div>
        </Card>
      ) : showForm && !newRedemption ? (
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Form Penukaran Poin</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Input
                label="Jumlah Poin"
                type="number"
                placeholder="Masukkan jumlah poin"
                value={formData.points}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, points: e.target.value })
                }
                required
                min="1"
                max={userPoints.toString()}
              />
              <p className="text-sm text-gray-500 mt-1">
                Poin tersedia: {userPoints.toLocaleString()}
              </p>
            </div>
            <Input
              label="Keterangan (opsional)"
              placeholder="Contoh: Tukar dengan pulsa"
              value={formData.description}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
            <div className="flex gap-3">
              <Button type="submit" disabled={submitting}>
                <Gift className="w-4 h-4 mr-2" />
                {submitting ? "Memproses..." : "Tukar Poin"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowForm(false);
                  setFormData({ points: "", description: "" });
                }}
                disabled={submitting}
              >
                Batal
              </Button>
            </div>
          </form>
        </Card>
      ) : null}

      {/* Redemption History */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">Riwayat Penukaran</h2>
        {redemptions.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Gift className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Belum ada riwayat penukaran</p>
          </div>
        ) : (
          <div className="space-y-4">
            {redemptions.map((redemption) => (
              <div
                key={redemption.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  {getStatusIcon(redemption.status)}
                  <div>
                    <div className="flex items-center gap-2">
                      <code className="text-sm font-mono bg-white px-2 py-1 rounded">
                        {redemption.code}
                      </code>
                      <button
                        onClick={() => copyToClipboard(redemption.code)}
                        className="p-1 hover:bg-gray-200 rounded transition-colors"
                        title="Salin kode"
                      >
                        {copiedCode === redemption.code ? (
                          <Check className="w-4 h-4 text-green-600" />
                        ) : (
                          <Copy className="w-4 h-4 text-gray-500" />
                        )}
                      </button>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {redemption.description}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(redemption.createdAt).toLocaleDateString(
                        "id-ID",
                        {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        },
                      )}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-orange-600">
                    -{redemption.points.toLocaleString()} poin
                  </p>
                  <div className="mt-1">
                    {getStatusBadge(redemption.status)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
