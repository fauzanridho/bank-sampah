"use client";

import { useState, useEffect, ChangeEvent } from "react";
import { Trash2, Edit, Plus, X, Save } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface WastePrice {
  id: string;
  wasteType: string;
  pricePerKg: number;
  createdAt: string;
  updatedAt: string;
}

export default function HargaSampahPage() {
  const [wastePrices, setWastePrices] = useState<WastePrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Form states
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    wasteType: "",
    pricePerKg: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchWastePrices();
  }, []);

  const fetchWastePrices = async () => {
    try {
      const res = await fetch("/api/waste-prices");
      if (res.ok) {
        const data = await res.json();
        setWastePrices(data);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setError("Gagal memuat data harga sampah");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const url = editingId
        ? `/api/waste-prices/${editingId}`
        : "/api/waste-prices";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Terjadi kesalahan");
      }

      setSuccess(
        editingId
          ? "Harga sampah berhasil diperbarui"
          : "Harga sampah berhasil ditambahkan",
      );
      setFormData({ wasteType: "", pricePerKg: "" });
      setShowForm(false);
      setEditingId(null);
      fetchWastePrices();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (wastePrice: WastePrice) => {
    setFormData({
      wasteType: wastePrice.wasteType,
      pricePerKg: wastePrice.pricePerKg.toString(),
    });
    setEditingId(wastePrice.id);
    setShowForm(true);
    setError("");
    setSuccess("");
  };

  const handleDelete = async (id: string, wasteType: string) => {
    if (
      !confirm(`Apakah Anda yakin ingin menghapus jenis sampah "${wasteType}"?`)
    ) {
      return;
    }

    setError("");
    setSuccess("");

    try {
      const res = await fetch(`/api/waste-prices/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Gagal menghapus harga sampah");
      }

      setSuccess("Harga sampah berhasil dihapus");
      fetchWastePrices();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ wasteType: "", pricePerKg: "" });
    setError("");
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Harga Sampah</h1>
            <p className="text-gray-600">
              Kelola jenis dan harga sampah per kg
            </p>
          </div>
          {!showForm && (
            <Button onClick={() => setShowForm(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Tambah Jenis Sampah
            </Button>
          )}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
            {success}
          </div>
        )}

        {showForm && (
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">
              {editingId ? "Edit Harga Sampah" : "Tambah Jenis Sampah Baru"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Jenis Sampah"
                placeholder="Contoh: Plastik, Kertas, Logam"
                value={formData.wasteType}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, wasteType: e.target.value })
                }
                required
                disabled={editingId !== null}
              />
              <Input
                label="Harga per Kg (Rp)"
                type="number"
                placeholder="Contoh: 2000"
                value={formData.pricePerKg}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, pricePerKg: e.target.value })
                }
                required
                min="0"
              />
              <div className="flex gap-3">
                <Button type="submit" disabled={submitting}>
                  <Save className="w-4 h-4 mr-2" />
                  {submitting ? "Menyimpan..." : "Simpan"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancel}
                  disabled={submitting}
                >
                  <X className="w-4 h-4 mr-2" />
                  Batal
                </Button>
              </div>
            </form>
          </Card>
        )}

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    No
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Jenis Sampah
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Harga per Kg
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Terakhir Diperbarui
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {wastePrices.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-8 text-center text-gray-500"
                    >
                      Belum ada data harga sampah
                    </td>
                  </tr>
                ) : (
                  wastePrices.map((price, index) => (
                    <tr key={price.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {index + 1}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium bg-green-100 text-green-800">
                          {price.wasteType}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                        {formatCurrency(price.pricePerKg)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(price.updatedAt).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(price)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              handleDelete(price.id, price.wasteType)
                            }
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Hapus"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
