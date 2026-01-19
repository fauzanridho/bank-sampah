import Link from "next/link";
import {
  Recycle,
  Leaf,
  Coins,
  Calendar,
  Users,
  TrendingUp,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { prisma } from "@/lib/prisma";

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
  Tembaga: "🪙",
};

const getWasteIcon = (wasteType: string): string => {
  return WASTE_ICONS[wasteType] || "♻️";
};

export default async function HomePage() {
  // Fetch waste prices from database
  const wastePrices = await prisma.wastePrice.findMany({
    orderBy: { pricePerKg: "desc" },
    take: 6, // Show top 6 waste types
  });

  // Fetch stats from database
  const totalNasabah = await prisma.user.count({
    where: { role: "NASABAH" },
  });

  const totalWeight = await prisma.transaction.aggregate({
    where: { status: "VALIDATED" },
    _sum: { weight: true },
  });

  const totalPoints = await prisma.user.aggregate({
    where: { role: "NASABAH" },
    _sum: { points: true },
  });

  // Get 2 sample transactions for hero section
  const sampleTransactions = await prisma.transaction.findMany({
    where: { status: "VALIDATED" },
    orderBy: { createdAt: "desc" },
    take: 2,
  });

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-50 to-white">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Leaf className="w-4 h-4" />
                <span>Desa Penggarutan, Bumiayu, Brebes</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Bank Sampah Digital
                <span className="text-green-600 block">
                  Ubah Sampah Jadi Tabungan
                </span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
                Bergabung dengan kami untuk menjaga lingkungan tetap bersih
                sambil mendapatkan poin yang bisa ditukarkan. Mulai setor sampah
                Anda hari ini!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/register">
                  <Button size="lg" className="w-full sm:w-auto">
                    Daftar Sekarang
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Masuk ke Akun
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="absolute -top-10 -right-10 w-72 h-72 bg-green-200 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-orange-200 rounded-full blur-3xl opacity-50"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center">
                    <Recycle className="w-8 h-8 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Total Saldo Anda</p>
                    <p className="text-3xl font-bold text-gray-900">
                      15.500{" "}
                      <span className="text-lg text-green-600">Poin</span>
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  {sampleTransactions.length > 0 ? (
                    sampleTransactions.map((tx) => (
                      <div
                        key={tx.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">
                            {getWasteIcon(tx.wasteType)}
                          </span>
                          <div>
                            <p className="font-medium">{tx.wasteType}</p>
                            <p className="text-sm text-gray-500">
                              {tx.weight} kg
                            </p>
                          </div>
                        </div>
                        <p className="text-green-600 font-semibold">
                          +{tx.points.toLocaleString()} poin
                        </p>
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">🧴</span>
                          <div>
                            <p className="font-medium">Plastik</p>
                            <p className="text-sm text-gray-500">2.5 kg</p>
                          </div>
                        </div>
                        <p className="text-green-600 font-semibold">
                          +5.000 poin
                        </p>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">📄</span>
                          <div>
                            <p className="font-medium">Kertas</p>
                            <p className="text-sm text-gray-500">5.0 kg</p>
                          </div>
                        </div>
                        <p className="text-green-600 font-semibold">
                          +7.500 poin
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                icon: Users,
                value: `${totalNasabah}+`,
                label: "Nasabah Aktif",
              },
              {
                icon: Recycle,
                value: `${((totalWeight._sum.weight || 0) / 1000).toFixed(
                  1
                )} Ton`,
                label: "Sampah Terkumpul",
              },
              {
                icon: Coins,
                value: `${((totalPoints._sum.points || 0) / 1000).toFixed(0)}K`,
                label: "Poin Terdistribusi",
              },
              { icon: TrendingUp, value: "95%", label: "Tingkat Kepuasan" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-green-100 rounded-xl flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900">
                  {stat.value}
                </p>
                <p className="text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="tentang" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Apa itu Bank Sampah?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Bank Sampah adalah sistem pengelolaan sampah berbasis masyarakat
              yang mengubah sampah menjadi nilai ekonomi.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Recycle,
                title: "Kumpulkan Sampah",
                description:
                  "Pilah dan kumpulkan sampah rumah tangga Anda berdasarkan jenisnya (plastik, kertas, logam, kaca).",
              },
              {
                icon: Calendar,
                title: "Jadwalkan Penjemputan",
                description:
                  "Atur jadwal penjemputan atau setor langsung ke lokasi Bank Sampah terdekat.",
              },
              {
                icon: Coins,
                title: "Dapatkan Poin",
                description:
                  "Sampah yang disetor akan ditimbang dan dihitung nilai poinnya berdasarkan jenis dan berat.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="manfaat" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Manfaat Bergabung dengan Bank Sampah
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Dengan bergabung bersama kami, Anda tidak hanya membantu menjaga
                lingkungan, tetapi juga mendapatkan berbagai keuntungan.
              </p>
              <ul className="space-y-4">
                {[
                  "Mendapatkan poin yang bisa ditukarkan",
                  "Membantu menjaga kebersihan lingkungan",
                  "Mengurangi volume sampah ke TPA",
                  "Edukasi pengelolaan sampah rumah tangga",
                  "Penjemputan sampah gratis ke rumah",
                  "Akses mudah melalui aplikasi web",
                ].map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">
                  Harga Poin per Kilogram
                </h3>
                <div className="space-y-4">
                  {wastePrices.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-white/10 rounded-xl px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">
                          {getWasteIcon(item.wasteType)}
                        </span>
                        <span className="font-medium">{item.wasteType}</span>
                      </div>
                      <span className="font-semibold">
                        {item.pricePerKg.toLocaleString("id-ID")} poin/kg
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Siap Mengubah Sampah Jadi Tabungan?
          </h2>
          <p className="text-lg text-green-100 mb-8">
            Bergabung sekarang dan mulai setor sampah Anda untuk mendapatkan
            poin!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button variant="white" size="lg" className="w-full sm:w-auto">
                Daftar Gratis
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/login">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-white text-white hover:bg-white/10"
              >
                Sudah Punya Akun?
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontak" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Hubungi Kami
            </h2>
            <p className="text-lg text-gray-600">
              Punya pertanyaan? Jangan ragu untuk menghubungi kami.
            </p>
          </div>
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm p-8">
            <div className="grid sm:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Alamat</h3>
                <p className="text-gray-600">
                  Desa Penggarutan, Kecamatan Bumiayu,
                  <br />
                  Kabupaten Brebes, Jawa Tengah
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Kontak</h3>
                <p className="text-gray-600">
                  Telepon: +62 812 3456 7890
                  <br />
                  Email: banksampah@penggarutan.desa.id
                </p>
              </div>
              <div className="sm:col-span-2">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Jam Operasional
                </h3>
                <p className="text-gray-600">
                  Senin - Jumat: 08.00 - 16.00 WIB
                  <br />
                  Sabtu: 08.00 - 12.00 WIB
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
