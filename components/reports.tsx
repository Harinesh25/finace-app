"use client";

import { useTransactions } from "@/hooks/use-transactions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MobileSidebar } from "@/components/mobile-sidebar";
import { cn } from "@/lib/utils";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { CATEGORIES } from "@/lib/types";

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

function formatMonth(monthStr: string): string {
  const [year, month] = monthStr.split("-");
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

const COLORS = ["#22c55e", "#ef4444", "#3b82f6", "#f59e0b", "#8b5cf6", "#ec4899"];

export function Reports() {
  const { allTransactions, monthlyTotals, totals } = useTransactions();

  // Category breakdown for expenses
  const categoryExpenses = CATEGORIES.map((cat) => {
    const total = allTransactions
      .filter((t) => t.type === "expense" && t.category === cat.value)
      .reduce((sum, t) => sum + t.amount, 0);
    return { name: cat.label, value: total };
  }).filter((item) => item.value > 0);

  // Category breakdown for income
  const categoryIncome = CATEGORIES.map((cat) => {
    const total = allTransactions
      .filter((t) => t.type === "income" && t.category === cat.value)
      .reduce((sum, t) => sum + t.amount, 0);
    return { name: cat.label, value: total };
  }).filter((item) => item.value > 0);

  const chartData = monthlyTotals.slice(0, 6).reverse().map((item) => ({
    month: formatMonth(item.month),
    income: item.income,
    expenses: item.expenses,
    profit: item.profit,
  }));

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
          <p className="mb-2 font-medium text-foreground">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ value: number; name: string }> }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
          <p className="text-sm text-foreground">
            {payload[0].name}: {formatCurrency(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <MobileSidebar />
        <div>
          <h1 className="text-2xl font-bold text-foreground">Reports</h1>
          <p className="text-muted-foreground">
            Analyze your income and expenses
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Transactions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">
              {allTransactions.length}
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Average Income
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-income">
              {formatCurrency(
                monthlyTotals.length > 0
                  ? monthlyTotals.reduce((sum, m) => sum + m.income, 0) /
                      monthlyTotals.length
                  : 0
              )}
            </div>
            <p className="text-sm text-muted-foreground">per month</p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Average Expenses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-expense">
              {formatCurrency(
                monthlyTotals.length > 0
                  ? monthlyTotals.reduce((sum, m) => sum + m.expenses, 0) /
                      monthlyTotals.length
                  : 0
              )}
            </div>
            <p className="text-sm text-muted-foreground">per month</p>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Chart */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle>Monthly Overview</CardTitle>
        </CardHeader>
        <CardContent>
          {chartData.length === 0 ? (
            <div className="flex h-[300px] items-center justify-center">
              <p className="text-muted-foreground">No data available</p>
            </div>
          ) : (
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "#888" }}
                    axisLine={{ stroke: "#333" }}
                  />
                  <YAxis
                    tick={{ fill: "#888" }}
                    axisLine={{ stroke: "#333" }}
                    tickFormatter={(value) => `$${value}`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Bar
                    dataKey="income"
                    name="Income"
                    fill="#22c55e"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="expenses"
                    name="Expenses"
                    fill="#ef4444"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Category Breakdown */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Expense Categories</CardTitle>
          </CardHeader>
          <CardContent>
            {categoryExpenses.length === 0 ? (
              <div className="flex h-[250px] items-center justify-center">
                <p className="text-muted-foreground">No expenses recorded</p>
              </div>
            ) : (
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryExpenses}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryExpenses.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<PieTooltip />} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Income Categories</CardTitle>
          </CardHeader>
          <CardContent>
            {categoryIncome.length === 0 ? (
              <div className="flex h-[250px] items-center justify-center">
                <p className="text-muted-foreground">No income recorded</p>
              </div>
            ) : (
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryIncome}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryIncome.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<PieTooltip />} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Monthly Breakdown Table */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle>Monthly Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          {monthlyTotals.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-muted-foreground">No data available</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                      Month
                    </th>
                    <th className="pb-3 text-right text-sm font-medium text-muted-foreground">
                      Income
                    </th>
                    <th className="pb-3 text-right text-sm font-medium text-muted-foreground">
                      Expenses
                    </th>
                    <th className="pb-3 text-right text-sm font-medium text-muted-foreground">
                      Profit/Loss
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyTotals.map((item) => (
                    <tr key={item.month} className="border-b border-border">
                      <td className="py-3 font-medium">
                        {formatMonth(item.month)}
                      </td>
                      <td className="py-3 text-right text-income">
                        {formatCurrency(item.income)}
                      </td>
                      <td className="py-3 text-right text-expense">
                        {formatCurrency(item.expenses)}
                      </td>
                      <td
                        className={cn(
                          "py-3 text-right font-semibold",
                          item.profit >= 0 ? "text-income" : "text-expense"
                        )}
                      >
                        {formatCurrency(item.profit)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
