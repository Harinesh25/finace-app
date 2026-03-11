"use client";

import { useTransactions } from "@/hooks/use-transactions";
import { SummaryCards } from "@/components/summary-cards";
import { RecentTransactions } from "@/components/recent-transactions";
import { MobileSidebar } from "@/components/mobile-sidebar";

export function Dashboard() {
  const { transactions, totals } = useTransactions();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <MobileSidebar />
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your financial status
          </p>
        </div>
      </div>

      <SummaryCards {...totals} />

      <div className="grid gap-6 lg:grid-cols-2">
        <RecentTransactions transactions={transactions} />
        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">
            Quick Actions
          </h3>
          <div className="grid gap-3">
            <a
              href="/add"
              className="flex items-center gap-3 rounded-lg border border-border bg-secondary/30 p-4 transition-colors hover:bg-secondary/50"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-income/10">
                <span className="text-income">+</span>
              </div>
              <div>
                <p className="font-medium text-foreground">Add Income</p>
                <p className="text-sm text-muted-foreground">
                  Record a new income transaction
                </p>
              </div>
            </a>
            <a
              href="/add"
              className="flex items-center gap-3 rounded-lg border border-border bg-secondary/30 p-4 transition-colors hover:bg-secondary/50"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-expense/10">
                <span className="text-expense">-</span>
              </div>
              <div>
                <p className="font-medium text-foreground">Add Expense</p>
                <p className="text-sm text-muted-foreground">
                  Record a new expense transaction
                </p>
              </div>
            </a>
            <a
              href="/reports"
              className="flex items-center gap-3 rounded-lg border border-border bg-secondary/30 p-4 transition-colors hover:bg-secondary/50"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <span className="text-primary">📊</span>
              </div>
              <div>
                <p className="font-medium text-foreground">View Reports</p>
                <p className="text-sm text-muted-foreground">
                  Analyze your spending patterns
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
