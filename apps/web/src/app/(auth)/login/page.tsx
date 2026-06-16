"use client";
import { useState } from "react";
import { Zap, Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError((data as { error?: string }).error ?? "Credenciales incorrectas");
        return;
      }
      const { token } = await res.json() as { token: string };
      localStorage.setItem("hd_token", token);
      router.push("/dashboard");
    } catch {
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0F1C] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-[#0066FF] flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#0066FF]/20">
            <Zap className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-[#F9FAFB]" style={{ fontFamily: "Poppins, sans-serif" }}>
            HD Central
          </h1>
          <p className="text-[#6B7280] text-sm mt-1">Command Center</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[#9CA3AF] text-xs mb-1.5">Correo electrónico</label>
            <div className="relative">
              <Mail className="w-3.5 h-3.5 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-[#111827] border border-[#1F2937] text-[#F9FAFB] placeholder-[#6B7280] rounded-lg pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-[#0066FF] transition-colors"
                placeholder="correo@empresa.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-[#9CA3AF] text-xs mb-1.5">Contraseña</label>
            <div className="relative">
              <Lock className="w-3.5 h-3.5 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-[#111827] border border-[#1F2937] text-[#F9FAFB] placeholder-[#6B7280] rounded-lg pl-9 pr-10 py-2.5 text-sm focus:outline-none focus:border-[#0066FF] transition-colors"
                placeholder="••••••••"
              />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#9CA3AF]">
                {showPw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {error && <p className="text-[#EF4444] text-xs">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold py-2.5 rounded-lg text-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Verificando..." : "Ingresar"}
          </button>
        </form>

        <p className="text-center text-[#374151] text-xs mt-6">central.heavenlydreams.com.mx</p>
      </div>
    </div>
  );
}
