import { Sidebar } from "@/components/sidebar";
import { TransactionsTable } from "@/components/transactions-table";

export default function TransactionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="md:ml-64">
        <div className="p-6 lg:p-8">
          <TransactionsTable />
        </div>
      </main>
    </div>
  );
}
