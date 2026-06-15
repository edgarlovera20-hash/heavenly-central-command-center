"use client";
import { Bell, User, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

interface HeaderProps { title: string }

export function Header({ title }: HeaderProps) {
  const router = useRouter();

  function handleLogout() {
    localStorage.removeItem("hd_token");
    router.push("/login");
  }

  const user = (() => {
    if (typeof window === "undefined") return null;
    try {
      const token = localStorage.getItem("hd_token");
      if (!token) return null;
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload as { email: string; name?: string; role: string };
    } catch { return null; }
  })();

  return (
    <header className="h-12 border-b border-[#1F2937] bg-[#0A0F1C] flex items-center justify-between px-5 flex-shrink-0">
      <h1
        className="text-[#F9FAFB] font-semibold text-sm"
        style={{ fontFamily: "Poppins, sans-serif" }}
      >
        {title}
      </h1>
      <div className="flex items-center gap-3">
        <button className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#0066FF] hover:bg-[#111827] transition-colors">
          <Bell className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2 pl-3 border-l border-[#1F2937]">
          <div className="w-7 h-7 rounded-full bg-[#0066FF]/20 flex items-center justify-center">
            <User className="w-3.5 h-3.5 text-[#0066FF]" />
          </div>
          <span className="text-[#9CA3AF] text-xs">{user?.name ?? user?.email ?? "Usuario"}</span>
          <button onClick={handleLogout} className="p-1 text-[#9CA3AF] hover:text-[#EF4444] transition-colors ml-1">
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
