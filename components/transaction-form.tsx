"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTransactions } from "@/hooks/use-transactions";
import { Transaction, TransactionType, Category, CATEGORIES } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MobileSidebar } from "@/components/mobile-sidebar";
import { cn } from "@/lib/utils";

interface TransactionFormProps {
  editTransaction?: Transaction;
  onSuccess?: () => void;
}

export function TransactionForm({ editTransaction, onSuccess }: TransactionFormProps) {
  const router = useRouter();
  const { addTransaction, updateTransaction } = useTransactions();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    date: editTransaction?.date || new Date().toISOString().split("T")[0],
    type: editTransaction?.type || ("expense" as TransactionType),
    category: editTransaction?.category || ("other" as Category),
    amount: editTransaction?.amount?.toString() || "",
    notes: editTransaction?.notes || "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const transactionData = {
        date: formData.date,
        type: formData.type,
        category: formData.category,
        amount: parseFloat(formData.amount),
        notes: formData.notes,
      };

      if (editTransaction) {
        await updateTransaction(editTransaction.id, transactionData);
      } else {
        await addTransaction(transactionData);
      }

      if (onSuccess) {
        onSuccess();
      } else {
        router.push("/transactions");
      }
    } catch {
      console.error("Failed to save transaction");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {!editTransaction && (
        <div className="flex items-center gap-4">
          <MobileSidebar />
          <div>
            <h1 className="text-2xl font-bold text-foreground">Add Transaction</h1>
            <p className="text-muted-foreground">
              Record a new income or expense
            </p>
          </div>
        </div>
      )}

      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle>
            {editTransaction ? "Edit Transaction" : "Transaction Details"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  required
                  className="bg-secondary"
                />
              </div>

              <div className="space-y-2">
                <Label>Transaction Type</Label>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className={cn(
                      "flex-1",
                      formData.type === "income" &&
                        "border-income bg-income/10 text-income hover:bg-income/20"
                    )}
                    onClick={() => setFormData({ ...formData, type: "income" })}
                  >
                    Income
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className={cn(
                      "flex-1",
                      formData.type === "expense" &&
                        "border-expense bg-expense/10 text-expense hover:bg-expense/20"
                    )}
                    onClick={() => setFormData({ ...formData, type: "expense" })}
                  >
                    Expense
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value: Category) =>
                    setFormData({ ...formData, category: value })
                  }
                >
                  <SelectTrigger className="bg-secondary">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <Input
                  id="amount"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  placeholder="0.00"
                  required
                  className="bg-secondary"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                placeholder="Add any additional notes..."
                className="min-h-[100px] bg-secondary"
              />
            </div>

            <div className="flex gap-3">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isSubmitting
                  ? "Saving..."
                  : editTransaction
                  ? "Update Transaction"
                  : "Add Transaction"}
              </Button>
              {!editTransaction && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push("/")}
                >
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
