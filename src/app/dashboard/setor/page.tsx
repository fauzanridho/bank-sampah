"use client";

import { useState, useEffect, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import {
  FileText,
  Scale,
  Calculator,
  AlertCircle,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { formatPoints } from "@/lib/utils";

interface WastePrice {
  id: string;
  wasteType: string;
  pricePerKg: number;
}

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
  Kaleng: "🥫",
  Besi: "⚙️",
  Aluminium: "🔧",
  Tembaga: "🪙",
};

const getWasteIcon = (wasteType: string): string => {
  return WASTE_ICONS[wasteType] || "♻️";
};

export default function SetorSampahPage() {
  const router = useRouter();
  const [wastePrices, setWastePrices] = useState<WastePrice[]>([]);
  const [loadingPrices, setLoadingPrices] = useState(true);
  const [formData, setFormData] = useState({
    wasteType: "",
    weight: "",
    notes: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchWastePrices();
  }, []);

  const fetchWastePrices = async () => {
    try {
      const res = await fetch("/api/waste-prices");
      if (res.ok) {
        const data = await res.json();
        setWastePrices(data);
        if (data.length > 0) {
          setFormData((prev) => ({ ...prev, wasteType: data[0].wasteType }));
        }
      }
    } catch (error) {
      console.error("Failed to fetch waste prices:", error);
      setError("Gagal memuat data harga sampah");
    } finally {
      setLoadingPrices(false);
    }
  };

  const selectedWastePrice = wastePrices.find(
    (wp) => wp.wasteType === formData.wasteType
  );

  const estimatedPoints =
    formData.weight && selectedWastePrice
      ? Math.floor(selectedWastePrice.pricePerKg * parseFloat(formData.weight))
      : 0;

  const wasteOptions = wastePrices.map((wp) => ({
    value: wp.wasteType,
    label: `${getWasteIcon(wp.wasteType)} ${
      wp.wasteType
    } (${wp.pricePerKg.toLocaleString()} poin/kg)`,
  }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const weight = parseFloat(formData.weight);
    if (isNaN(weight) || weight <= 0) {
      setError("Berat harus lebih dari 0");
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          wasteType: formData.wasteType,
          weight,
          notes: formData.notes,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Gagal menyimpan setoran");
      }

      setSuccess(true);
      setTimeout(() => {
        router.push("/dashboard");
        router.refresh();
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="p-4 md:p-8">
        <div className="max-w-lg mx-auto">
          <Card className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Setoran Berhasil!
            </h2>
            <p className="text-gray-600 mb-2">
              Setoran sampah Anda telah dicatat dan menunggu validasi admin.
            </p>
            <p className="text-green-600 font-semibold text-lg mb-4">
              +{formatPoints(estimatedPoints)} poin (estimasi)
            </p>
            <Button
              onClick={() => router.push("/dashboard")}
              className="w-full"
            >
              Kembali ke Dashboard
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Setor Sampah</h1>
        <p className="text-gray-600">Catat setoran sampah Anda</p>
      </div>

      <div className="max-w-2xl mx-auto grid md:grid-cols-2 gap-6">
        {/* Form */}
        <Card>
          <CardHeader
            title="Form Setoran"
            icon={<FileText className="w-5 h-5" />}
          />

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-600">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          {loadingPrices ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-green-600" />
            </div>
          ) : wastePrices.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>Belum ada jenis sampah yang terdaftar.</p>
              <p className="text-sm">
                Hubungi admin untuk menambahkan jenis sampah.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <Select
                label="Jenis Sampah"
                id="wasteType"
                options={wasteOptions}
                value={formData.wasteType}
                onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                  setFormData({ ...formData, wasteType: e.target.value })
                }
              />

              <div className="relative">
                <Input
                  label="Berat (kg)"
                  id="weight"
                  type="number"
                  step="0.1"
                  min="0.1"
                  placeholder="Masukkan berat dalam kg"
                  value={formData.weight}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setFormData({ ...formData, weight: e.target.value })
                  }
                  required
                />
                <Scale className="absolute right-4 top-9 w-5 h-5 text-gray-400" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Catatan (opsional)
                </label>
                <textarea
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 outline-none resize-none"
                  rows={3}
                  placeholder="Tambahkan catatan..."
                  value={formData.notes}
                  onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                />
              </div>

              <Button type="submit" className="w-full" isLoading={isLoading}>
                Simpan Setoran
              </Button>
            </form>
          )}
        </Card>

        {/* Estimation Card */}
        <Card className="bg-linear-to-br from-green-50 to-white h-fit">
          <CardHeader
            title="Estimasi Poin"
            icon={<Calculator className="w-5 h-5" />}
          />

          <div className="text-center py-6">
            <div className="text-5xl mb-4">
              {getWasteIcon(formData.wasteType)}
            </div>
            <p className="text-sm text-gray-500 mb-1">
              Jenis: {formData.wasteType || "-"}
            </p>
            <p className="text-sm text-gray-500 mb-1">
              Harga:{" "}
              {selectedWastePrice
                ? `${selectedWastePrice.pricePerKg.toLocaleString()} poin/kg`
                : "-"}
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Berat: {formData.weight ? `${formData.weight} kg` : "- kg"}
            </p>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <p className="text-sm text-gray-500">Estimasi Poin</p>
              <p className="text-4xl font-bold text-green-600">
                {formatPoints(estimatedPoints)}
              </p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-xs text-gray-500 text-center">
              * Poin final akan ditentukan setelah validasi admin
            </p>
          </div>
        </Card>
      </div>

      {/* Price Reference */}
      <div className="max-w-2xl mx-auto mt-6">
        <Card>
          <CardHeader title="Daftar Harga Poin" />
          {loadingPrices ? (
            <div className="flex items-center justify-center py-4">
              <Loader2 className="w-6 h-6 animate-spin text-green-600" />
            </div>
          ) : wastePrices.length === 0 ? (
            <p className="text-center text-gray-500 py-4">
              Belum ada data harga
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {wastePrices.map((wp) => (
                <div
                  key={wp.id}
                  className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl"
                >
                  <span className="text-xl">{getWasteIcon(wp.wasteType)}</span>
                  <div>
                    <p className="font-medium text-sm text-gray-900">
                      {wp.wasteType}
                    </p>
                    <p className="text-xs text-green-600">
                      {wp.pricePerKg.toLocaleString()} poin/kg
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
