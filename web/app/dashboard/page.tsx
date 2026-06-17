import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";

export default function DashboardPage() {
  return (
    <main className="flex min-h-screen bg-[#030712]">
      <Sidebar />

      <section className="flex-1 p-8">
        <Navbar />
        {/* contenido dashboard */}
      </section>
    </main>
  );
}
