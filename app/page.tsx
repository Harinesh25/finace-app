import { Sidebar } from "@/components/sidebar";
import { Dashboard } from "@/components/dashboard";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="md:ml-64">
        <div className="p-6 lg:p-8">
          <Dashboard />
        </div>
      </main>
    </div>
  );
}
