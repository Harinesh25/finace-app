"use client";

import useSWR from "swr";
import {
  getTransactions,
  addTransaction as addTx,
  updateTransaction as updateTx,
  deleteTransaction as deleteTx,
  filterTransactions,
  calculateTotals,
  getMonthlyTotals,
} from "@/lib/store";
import { Transaction, TransactionFilters } from "@/lib/types";

const TRANSACTIONS_KEY = "transactions";

export function useTransactions(filters?: TransactionFilters) {
  const { data, mutate } = useSWR(TRANSACTIONS_KEY, getTransactions, {
    fallbackData: [],
  });

  const transactions = data || [];
  const filteredTransactions = filters
    ? filterTransactions(transactions, filters)
    : transactions;

  const totals = calculateTotals(filteredTransactions);
  const monthlyTotals = getMonthlyTotals(transactions);

  const addTransaction = async (transaction: Omit<Transaction, "id">) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID(),
    };
    addTx(newTransaction);
    await mutate();
    return newTransaction;
  };

  const updateTransaction = async (
    id: string,
    updates: Partial<Transaction>
  ) => {
    updateTx(id, updates);
    await mutate();
  };

  const deleteTransaction = async (id: string) => {
    deleteTx(id);
    await mutate();
  };

  return {
    transactions: filteredTransactions,
    allTransactions: transactions,
    totals,
    monthlyTotals,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    refresh: mutate,
  };
}
