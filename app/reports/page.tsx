import { Sidebar } from "@/components/sidebar";
import { Reports } from "@/components/reports";

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="md:ml-64">
        <div className="p-6 lg:p-8">
          <Reports />
        </div>
      </main>
    </div>
  );
}
