"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ClipboardList, MessageCircle, Users, Zap } from "lucide-react";

interface DashboardStats {
  totalSurveys: number;
  totalChats: number;
  totalUsers: number;
  totalTokens: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalSurveys: 0,
    totalChats: 0,
    totalUsers: 0,
    totalTokens: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch("/api/admin/analytics");
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch {
        // Stats not available
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  const cards = [
    {
      title: "총 설문 수",
      value: stats.totalSurveys,
      icon: ClipboardList,
      color: "text-blue-600 bg-blue-50",
    },
    {
      title: "채팅 세션",
      value: stats.totalChats,
      icon: MessageCircle,
      color: "text-green-600 bg-green-50",
    },
    {
      title: "등록 사용자",
      value: stats.totalUsers,
      icon: Users,
      color: "text-purple-600 bg-purple-50",
    },
    {
      title: "AI 토큰 사용",
      value: stats.totalTokens.toLocaleString(),
      icon: Zap,
      color: "text-orange-600 bg-orange-50",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold">관리자 대시보드</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        323 플랫폼 운영 현황을 한눈에 확인하세요.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              <div className={`rounded-lg p-2 ${card.color}`}>
                <card.icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">
                {loading ? "..." : card.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
