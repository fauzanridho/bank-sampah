"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Calendar,
  MapPin,
  Clock,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

export default function JadwalPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    address: "",
    notes: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (!formData.date || !formData.time || !formData.address) {
      setError("Tanggal, waktu, dan alamat diperlukan");
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/schedules", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Gagal menyimpan jadwal");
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
              Jadwal Berhasil Dibuat!
            </h2>
            <p className="text-gray-600 mb-4">
              Tim kami akan mengunjungi alamat Anda sesuai jadwal yang
              ditentukan.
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

  // Get minimum date (tomorrow)
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Jadwal Penjemputan</h1>
        <p className="text-gray-600">
          Atur jadwal penjemputan sampah ke rumah Anda
        </p>
      </div>

      <div className="max-w-lg mx-auto">
        <Card>
          <CardHeader
            title="Buat Jadwal Baru"
            icon={<Calendar className="w-5 h-5" />}
          />

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-600">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <Input
                label="Tanggal Penjemputan"
                id="date"
                type="date"
                min={minDate}
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                required
              />
              <Calendar className="absolute right-4 top-9 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Waktu Penjemputan
              </label>
              <select
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 outline-none bg-white"
                value={formData.time}
                onChange={(e) =>
                  setFormData({ ...formData, time: e.target.value })
                }
                required
              >
                <option value="">Pilih Waktu</option>
                <option value="08:00 - 10:00">08:00 - 10:00</option>
                <option value="10:00 - 12:00">10:00 - 12:00</option>
                <option value="13:00 - 15:00">13:00 - 15:00</option>
                <option value="15:00 - 17:00">15:00 - 17:00</option>
              </select>
              <Clock className="absolute right-4 top-9 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Alamat Penjemputan
              </label>
              <textarea
                className="w-full px-4 py-3 pl-12 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 outline-none resize-none"
                rows={3}
                placeholder="Masukkan alamat lengkap..."
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                required
              />
              <MapPin className="absolute left-4 top-10 w-5 h-5 text-gray-400" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Catatan (opsional)
              </label>
              <textarea
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 outline-none resize-none"
                rows={2}
                placeholder="Tambahkan catatan untuk petugas..."
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
              />
            </div>

            <Button type="submit" className="w-full" isLoading={isLoading}>
              Buat Jadwal
            </Button>
          </form>
        </Card>

        {/* Info */}
        <div className="mt-6 p-4 bg-blue-50 rounded-xl">
          <h3 className="font-medium text-blue-900 mb-2">Informasi:</h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Jadwal penjemputan minimal H+1 dari hari ini</li>
            <li>• Pastikan ada yang menerima petugas di rumah</li>
            <li>• Sampah sudah dipilah sebelum dijemput</li>
            <li>• Hubungi kami jika ingin membatalkan jadwal</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
