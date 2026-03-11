import { Sidebar } from "@/components/sidebar";
import { TransactionForm } from "@/components/transaction-form";

export default function AddTransactionPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="md:ml-64">
        <div className="p-6 lg:p-8">
          <TransactionForm />
        </div>
      </main>
    </div>
  );
}
