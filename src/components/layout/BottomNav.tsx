"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  FileText,
  Calendar,
  User,
  LayoutDashboard,
  Users,
  Settings,
  Gift,
} from "lucide-react";
import { cn } from "@/lib/cn";

interface BottomNavProps {
  isAdmin?: boolean;
}

export function BottomNav({ isAdmin = false }: BottomNavProps) {
  const pathname = usePathname();

  const nasabahLinks = [
    { href: "/dashboard", icon: Home, label: "Beranda" },
    { href: "/dashboard/setor", icon: FileText, label: "Setor" },
    { href: "/dashboard/tukar-poin", icon: Gift, label: "Tukar" },
    { href: "/dashboard/profil", icon: User, label: "Profil" },
  ];

  const adminLinks = [
    { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/admin/nasabah", icon: Users, label: "Nasabah" },
    { href: "/admin/transaksi", icon: FileText, label: "Transaksi" },
    { href: "/admin/laporan", icon: Settings, label: "Laporan" },
  ];

  const links = isAdmin ? adminLinks : nasabahLinks;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 md:hidden">
      <div className="flex justify-around items-center py-2">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200",
                isActive
                  ? "text-green-600"
                  : "text-gray-500 hover:text-green-600"
              )}
            >
              <link.icon className={cn("w-5 h-5", isActive && "scale-110")} />
              <span className="text-xs font-medium">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
