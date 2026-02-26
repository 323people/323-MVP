"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LogOut, ClipboardList, MessageCircle, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

export default function MyPage() {
  const { user, profile, loading, signOut } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <User className="h-16 w-16 text-muted-foreground/30" />
        <h2 className="mt-4 text-lg font-bold">로그인이 필요해요</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          로그인하면 설문 결과와 채팅 기록을 저장할 수 있어요.
        </p>
        <Button asChild className="mt-6 rounded-full px-6">
          <Link href="/login">로그인하기</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      {/* Profile */}
      <div className="rounded-2xl border bg-white p-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <span className="text-2xl font-bold text-primary">
            {(profile?.nickname || user.email || "U")[0].toUpperCase()}
          </span>
        </div>
        <p className="mt-3 font-bold">
          {profile?.nickname || "사용자"}
        </p>
        <p className="text-xs text-muted-foreground">{user.email}</p>
      </div>

      {/* Menu */}
      <div className="mt-6 space-y-2">
        <Link
          href="/survey"
          className="flex items-center gap-3 rounded-xl border bg-white px-4 py-3.5 text-sm font-medium transition-colors hover:bg-muted/50"
        >
          <ClipboardList className="h-5 w-5 text-primary" />
          새 설문 시작하기
        </Link>
        <Link
          href="/chat"
          className="flex items-center gap-3 rounded-xl border bg-white px-4 py-3.5 text-sm font-medium transition-colors hover:bg-muted/50"
        >
          <MessageCircle className="h-5 w-5 text-primary" />
          AI 코치 채팅
        </Link>
      </div>

      {/* Sign out */}
      <Button
        variant="ghost"
        className="mt-8 w-full gap-2 text-muted-foreground"
        onClick={signOut}
      >
        <LogOut className="h-4 w-4" />
        로그아웃
      </Button>
    </div>
  );
}
