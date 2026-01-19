"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Recycle, Menu, X, User, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";

export function Header() {
  const { data: session, status } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Show consistent UI during hydration
  const showAuthButtons = mounted && status !== "loading";

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
              <Recycle className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-bold text-gray-900">Bank Sampah</h1>
              <p className="text-xs text-gray-500">Desa Penggarutan</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-gray-600 hover:text-green-600 transition-colors"
            >
              Beranda
            </Link>
            <Link
              href="/#tentang"
              className="text-gray-600 hover:text-green-600 transition-colors"
            >
              Tentang
            </Link>
            <Link
              href="/#manfaat"
              className="text-gray-600 hover:text-green-600 transition-colors"
            >
              Manfaat
            </Link>
            <Link
              href="/#kontak"
              className="text-gray-600 hover:text-green-600 transition-colors"
            >
              Kontak
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {!showAuthButtons ? (
              <div className="w-24 h-8 bg-gray-100 rounded animate-pulse"></div>
            ) : session ? (
              <div className="flex items-center gap-3">
                <Link
                  href={session.user.role === "ADMIN" ? "/admin" : "/dashboard"}
                >
                  <Button variant="outline" size="sm">
                    <User className="w-4 h-4 mr-2" />
                    Dashboard
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => signOut({ callbackUrl: "/" })}
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="outline" size="sm">
                    Masuk
                  </Button>
                </Link>
                <Link href="/register">
                  <Button variant="primary" size="sm">
                    Daftar
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-green-600"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-3">
            <Link
              href="/"
              className="block py-2 text-gray-600 hover:text-green-600"
              onClick={() => setIsMenuOpen(false)}
            >
              Beranda
            </Link>
            <Link
              href="/#tentang"
              className="block py-2 text-gray-600 hover:text-green-600"
              onClick={() => setIsMenuOpen(false)}
            >
              Tentang
            </Link>
            <Link
              href="/#manfaat"
              className="block py-2 text-gray-600 hover:text-green-600"
              onClick={() => setIsMenuOpen(false)}
            >
              Manfaat
            </Link>
            <Link
              href="/#kontak"
              className="block py-2 text-gray-600 hover:text-green-600"
              onClick={() => setIsMenuOpen(false)}
            >
              Kontak
            </Link>
            <div className="pt-4 border-t border-gray-200 space-y-2">
              {!showAuthButtons ? (
                <div className="w-full h-10 bg-gray-100 rounded animate-pulse"></div>
              ) : session ? (
                <>
                  <Link
                    href={
                      session.user.role === "ADMIN" ? "/admin" : "/dashboard"
                    }
                    className="block"
                  >
                    <Button variant="outline" className="w-full">
                      Dashboard
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    className="w-full"
                    onClick={() => signOut({ callbackUrl: "/" })}
                  >
                    Keluar
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/login" className="block">
                    <Button variant="outline" className="w-full">
                      Masuk
                    </Button>
                  </Link>
                  <Link href="/register" className="block">
                    <Button variant="primary" className="w-full">
                      Daftar
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
