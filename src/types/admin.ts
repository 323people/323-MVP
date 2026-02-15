export type AdminStats = {
  todaySurveys: number;
  todayChats: number;
  totalUsers: number;
  totalTokensUsed: number;
  recentEvents: {
    type: string;
    userId: string | null;
    createdAt: string;
    metadata: Record<string, unknown> | null;
  }[];
};
