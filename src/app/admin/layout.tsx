"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  FileText,
  ShoppingBag,
  Users,
  BarChart3,
  Settings,
} from "lucide-react";
import Logo from "@/components/layout/Logo";
import { cn } from "@/lib/utils";

const sidebarItems = [
  { href: "/admin", label: "대시보드", icon: LayoutDashboard },
  { href: "/admin/surveys", label: "설문 관리", icon: ClipboardList },
  { href: "/admin/prompts", label: "프롬프트 관리", icon: FileText },
  { href: "/admin/products", label: "상품 관리", icon: ShoppingBag },
  { href: "/admin/users", label: "사용자 관리", icon: Users },
  { href: "/admin/analytics", label: "통계", icon: BarChart3 },
  { href: "/admin/rules", label: "추천 규칙", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden w-60 shrink-0 border-r bg-white md:block">
        <div className="flex h-14 items-center border-b px-4">
          <Logo size="sm" />
          <span className="ml-2 text-xs font-medium text-muted-foreground">
            Admin
          </span>
        </div>
        <nav className="space-y-1 p-2">
          {sidebarItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/admin" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                  isActive
                    ? "bg-primary/10 font-medium text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto bg-muted/30">
        <div className="border-b bg-white px-6 py-3 md:hidden">
          <Logo size="sm" />
        </div>
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
