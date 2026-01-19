"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  Home,
  FileText,
  Calendar,
  User,
  LayoutDashboard,
  Users,
  Settings,
  LogOut,
  Recycle,
  Gift,
  DollarSign,
} from "lucide-react";
import { cn } from "@/lib/cn";

interface SidebarProps {
  isAdmin?: boolean;
  userName?: string;
}

export function Sidebar({ isAdmin = false, userName = "User" }: SidebarProps) {
  const pathname = usePathname();

  const nasabahLinks = [
    { href: "/dashboard", icon: Home, label: "Beranda" },
    { href: "/dashboard/setor", icon: FileText, label: "Setor Sampah" },
    { href: "/dashboard/riwayat", icon: FileText, label: "Riwayat" },
    { href: "/dashboard/jadwal", icon: Calendar, label: "Jadwal Penjemputan" },
    { href: "/dashboard/tukar-poin", icon: Gift, label: "Tukar Poin" },
    { href: "/dashboard/profil", icon: User, label: "Profil" },
  ];

  const adminLinks = [
    { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/admin/nasabah", icon: Users, label: "Kelola Nasabah" },
    { href: "/admin/transaksi", icon: FileText, label: "Transaksi" },
    { href: "/admin/jadwal", icon: Calendar, label: "Jadwal" },
    { href: "/admin/harga-sampah", icon: DollarSign, label: "Harga Sampah" },
    { href: "/admin/penukaran", icon: Gift, label: "Penukaran Poin" },
    { href: "/admin/laporan", icon: Settings, label: "Laporan" },
  ];

  const links = isAdmin ? adminLinks : nasabahLinks;

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <Link
          href={isAdmin ? "/admin" : "/dashboard"}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
            <Recycle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-gray-900">Bank Sampah</h1>
            <p className="text-xs text-gray-500">Desa Penggarutan</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                    isActive
                      ? "bg-green-50 text-green-600 font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  )}
                >
                  <link.icon className="w-5 h-5" />
                  <span>{link.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User & Logout */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 px-4 py-3 mb-2">
          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-green-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {userName}
            </p>
            <p className="text-xs text-gray-500">
              {isAdmin ? "Admin" : "Nasabah"}
            </p>
          </div>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          <span>Keluar</span>
        </button>
      </div>
    </aside>
  );
}
