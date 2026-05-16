import { BuilderNav } from "@/components/builder/BuilderNav";
import { Sidebar } from "@/components/shared/Sidebar";
import { LivePreview } from "@/components/builder/LivePreview";
import { FloatingFooter } from "@/components/builder/FloatingFooter";

export default function BuilderLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background-teal text-foreground selection:bg-accent-cyan/30">
      <BuilderNav />
      <div className="flex">
        <Sidebar variant="teal" />
        <main className="flex-1 min-w-0 bg-[#0b1211]">
          {children}
        </main>
        <LivePreview />
      </div>
      <FloatingFooter />
    </div>
  );
}
