"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, DollarSign, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";

interface SummaryCardsProps {
  totalIncome: number;
  totalExpenses: number;
  netProfitLoss: number;
  balance: number;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function SummaryCards({
  totalIncome,
  totalExpenses,
  netProfitLoss,
  balance,
}: SummaryCardsProps) {
  const cards = [
    {
      title: "Total Income",
      value: totalIncome,
      icon: TrendingUp,
      className: "text-income",
      bgClass: "bg-income/10",
    },
    {
      title: "Total Expenses",
      value: totalExpenses,
      icon: TrendingDown,
      className: "text-expense",
      bgClass: "bg-expense/10",
    },
    {
      title: "Net Profit/Loss",
      value: netProfitLoss,
      icon: DollarSign,
      className: netProfitLoss >= 0 ? "text-income" : "text-expense",
      bgClass: netProfitLoss >= 0 ? "bg-income/10" : "bg-expense/10",
    },
    {
      title: "Current Balance",
      value: balance,
      icon: Wallet,
      className: "text-primary",
      bgClass: "bg-primary/10",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title} className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <div className={cn("rounded-lg p-2", card.bgClass)}>
              <card.icon className={cn("h-4 w-4", card.className)} />
            </div>
          </CardHeader>
          <CardContent>
            <div className={cn("text-2xl font-bold", card.className)}>
              {formatCurrency(card.value)}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
