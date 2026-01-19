import Link from "next/link";
import { Recycle, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
                <Recycle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-white">Bank Sampah</h1>
                <p className="text-xs text-gray-400">Desa Penggarutan</p>
              </div>
            </Link>
            <p className="text-gray-400 max-w-md">
              Bank Sampah Digital untuk masyarakat Desa Penggarutan, Bumiayu,
              Brebes. Ubah sampah menjadi tabungan dan berkontribusi untuk
              lingkungan yang lebih bersih.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Menu</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-400 hover:text-green-500 transition-colors"
                >
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  href="/#tentang"
                  className="text-gray-400 hover:text-green-500 transition-colors"
                >
                  Tentang
                </Link>
              </li>
              <li>
                <Link
                  href="/#manfaat"
                  className="text-gray-400 hover:text-green-500 transition-colors"
                >
                  Manfaat
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="text-gray-400 hover:text-green-500 transition-colors"
                >
                  Masuk
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Kontak</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4 text-green-500" />
                <span>Desa Penggarutan, Bumiayu, Brebes</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Phone className="w-4 h-4 text-green-500" />
                <span>+62 812 3456 7890</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4 text-green-500" />
                <span>banksampah@penggarutan.desa.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; 2026 Bank Sampah Desa Penggarutan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
