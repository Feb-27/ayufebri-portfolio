import { ArrowLeft, ArrowRight } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
export default function Login() {
  const [error, setError] = useState(""); const navigate = useNavigate();
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError("");
    const data = new FormData(e.currentTarget); const email = String(data.get("email")); const password = String(data.get("password"));
    if (isSupabaseConfigured) {
      const { error } = await supabase!.auth.signInWithPassword({ email, password });
      if (!error) navigate("/admin"); else setError(error.message);
    } else if (email === "admin@ayufebri.com" && password === "ayu2024") { localStorage.setItem("ayu-admin", "true"); navigate("/admin"); }
    else setError("Email atau password belum sesuai.");
  }
  return <main className="min-h-screen bg-foreground text-background p-6 md:p-12"><Link to="/" className="inline-flex items-center gap-2 text-sm text-background/60 hover:text-background"><ArrowLeft size={16}/> Kembali ke portfolio</Link><div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center"><p className="mono text-xs uppercase tracking-[.25em] text-accent">Ayu Febri / Studio</p><h1 className="mt-5 text-5xl tracking-tight">Welcome back<span className="text-rose-400">.</span></h1><p className="mt-4 text-background/60">Masuk untuk mengelola karya dan cerita di portfolio kamu.</p><form onSubmit={submit} className="mt-10 grid gap-4"><input name="email" type="email" required placeholder="Email" className="h-14 border-b border-background/30 bg-transparent px-1 outline-none placeholder:text-background/40 focus:border-accent"/><input name="password" type="password" required placeholder="Password" className="h-14 border-b border-background/30 bg-transparent px-1 outline-none placeholder:text-background/40 focus:border-accent"/>{error && <p className="text-sm text-rose-300">{error}</p>}<button className="mt-4 inline-flex h-14 items-center justify-center gap-2 bg-accent text-foreground hover:bg-accent/80 transition-colors">Masuk ke studio <ArrowRight size={17}/></button></form>{!isSupabaseConfigured && <p className="mt-8 mono text-[10px] uppercase tracking-widest text-background/40">Demo: admin@ayufebri.com / ayu2024</p>}</div></main>;
}
