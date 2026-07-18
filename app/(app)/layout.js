import Sidebar from "@/components/Sidebar";
import AIChat from "@/components/AIChat";
import CommandPalette from "@/components/CommandPalette";

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-[#0F1122] transition-colors">
      <Sidebar />
      <div className="flex-1 min-w-0 pb-20 lg:pb-0">{children}</div>
      <AIChat />
      <CommandPalette />
    </div>
  );
}