import { ArrowLeft, Edit3, Image, LogOut, Plus, Trash2, Video, X } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { projects as starterProjects, type Project } from "@/data/config";
import { createProject, deleteProject, fetchProjects, updateProject } from "@/lib/portfolioApi";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

const categories = ["Video editor", "Animation", "AR development", "Photography", "Graphic design"];
type AssetType = "photo" | "video";
type FormState = { title: string; description: string; image: string; video: string; category: string; year: string; assetType: AssetType };
const emptyForm = (): FormState => ({ title: "", description: "", image: "", video: "", category: categories[0], year: new Date().getFullYear().toString(), assetType: "photo" });

export default function Admin() {
  const navigate = useNavigate();
  const [items, setItems] = useState<Project[]>([]);
  const [form, setForm] = useState<FormState>(emptyForm());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState("");
  useEffect(() => { async function load() { if (isSupabaseConfigured) { const { data } = await supabase!.auth.getSession(); if (!data.session) { navigate("/login"); return; } try { setItems(await fetchProjects()); } catch { setUploadError("Gagal memuat aset dari Supabase."); } } else { if (localStorage.getItem("ayu-admin") !== "true") navigate("/login"); const saved = localStorage.getItem("ayu-projects"); setItems(saved ? JSON.parse(saved) : starterProjects); } } load(); }, [navigate]);
  function save(next: Project[]) {
    try { localStorage.setItem("ayu-projects", JSON.stringify(next)); setItems(next); return true; }
    catch { setUploadError("Penyimpanan browser penuh. Gunakan file lebih kecil atau hapus aset lama."); return false; }
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!form.title || (form.assetType === "photo" && !form.image) || (form.assetType === "video" && !form.video)) { setUploadError("Lengkapi judul dan URL aset terlebih dahulu."); return; }
    try {
      if (isSupabaseConfigured) {
        const asset: Project = { title: form.title, description: form.description, image: form.image, video: form.assetType === "video" ? form.video : undefined, assetType: form.assetType, category: form.category, year: form.year, tags: [form.category], id: editingId || undefined };
        if (editingId) await updateProject(asset); else await createProject(asset);
        setItems(await fetchProjects());
      } else {
        const asset: Project = { ...form, id: editingId || Date.now().toString(), tags: [form.category] };
        const next = editingId ? items.map(item => item.id === editingId ? asset : item) : [asset, ...items];
        if (!save(next)) return;
      }
      setForm(emptyForm()); setEditingId(null); setUploadError("");
    } catch (error) { setUploadError(error instanceof Error ? error.message : "Gagal menyimpan aset."); }
  }
  function edit(item: Project) {
    setEditingId(item.id || null);
    setForm({ title: item.title, description: item.description, image: item.image, video: item.video || "", category: item.category || categories[0], year: item.year || "", assetType: item.assetType || (item.video ? "video" : "photo") });
    setUploadError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function cancelEdit() { setEditingId(null); setForm(emptyForm()); setUploadError(""); }
  async function remove(item: Project) {
    try { if (isSupabaseConfigured && item.id) { await deleteProject(item.id); setItems(await fetchProjects()); } else { save(items.filter(x => x.id !== item.id)); } }
    catch (error) { setUploadError(error instanceof Error ? error.message : "Gagal menghapus aset."); }
  }
  return <main className="min-h-screen bg-foreground text-background">
    <header className="border-b border-background/15"><div className="container-mono flex h-20 items-center justify-between"><Link to="/" className="font-display text-lg">Ayu Febri<span className="text-accent">*</span></Link><div className="flex items-center gap-5 text-sm"><Link to="/" className="inline-flex items-center gap-2 text-background/60 hover:text-background"><ArrowLeft size={15}/> Lihat site</Link><button onClick={async () => { if (isSupabaseConfigured) await supabase!.auth.signOut(); localStorage.removeItem("ayu-admin"); navigate("/login"); }} className="inline-flex items-center gap-2 text-background/60 hover:text-background"><LogOut size={15}/> Keluar</button></div></div></header>
    <div className="container-mono py-16"><p className="mono text-xs uppercase tracking-[.25em] text-accent">Private studio</p><h1 className="mt-4 text-5xl tracking-tight">Manage your work<span className="text-rose-400">.</span></h1>
      <div className="mt-14 grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <form onSubmit={submit} className="h-fit border border-background/20 p-6"><h2 className="flex items-center gap-2 text-xl">{editingId ? <Edit3 size={18}/> : <Plus size={18}/>} {editingId ? "Edit asset" : "Add new asset"}</h2><div className="mt-6 grid gap-3">
          <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Judul karya *" required className="h-12 border-b border-background/20 bg-transparent px-2 text-sm outline-none placeholder:text-background/40 focus:border-accent"/>
          <div><label className="mb-2 block mono text-[10px] uppercase tracking-widest text-background/50">Jenis aset</label><div className="grid grid-cols-2 gap-2"><button type="button" onClick={() => setForm({ ...form, assetType: "photo" })} className={"flex h-11 items-center justify-center gap-2 border text-sm " + (form.assetType === "photo" ? "border-accent bg-accent text-foreground" : "border-background/20 text-background/60")}><Image size={15}/> Foto</button><button type="button" onClick={() => setForm({ ...form, assetType: "video" })} className={"flex h-11 items-center justify-center gap-2 border text-sm " + (form.assetType === "video" ? "border-accent bg-accent text-foreground" : "border-background/20 text-background/60")}><Video size={15}/> Video</button></div></div>
          <div><label className="mb-2 block mono text-[10px] uppercase tracking-widest text-background/50">Kategori</label><select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="h-12 w-full border border-background/20 bg-foreground px-2 text-sm outline-none focus:border-accent">{categories.map(category => <option key={category}>{category}</option>)}</select></div>
          <input value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} placeholder="Tahun" className="h-12 border-b border-background/20 bg-transparent px-2 text-sm outline-none placeholder:text-background/40 focus:border-accent"/>
          {form.assetType === "photo" ? <input value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} placeholder="Foto URL dari Supabase *" required className="h-12 border-b border-background/20 bg-transparent px-2 text-sm outline-none placeholder:text-background/40 focus:border-accent"/> : <input value={form.video} onChange={e => setForm({ ...form, video: e.target.value })} placeholder="Video URL dari Supabase *" required className="h-12 border-b border-background/20 bg-transparent px-2 text-sm outline-none placeholder:text-background/40 focus:border-accent"/>}
          <p className="border border-dashed border-background/30 p-4 text-xs leading-relaxed text-background/55">Upload file ke Supabase Storage, klik <strong className="text-background">Get URL</strong>, lalu paste URL sesuai jenis aset di atas. Video tidak membutuhkan thumbnail.</p>
          {uploadError && <p className="text-sm text-rose-300">{uploadError}</p>}
          <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Deskripsi karya" rows={4} className="border-b border-background/20 bg-transparent px-2 py-3 text-sm outline-none placeholder:text-background/40 focus:border-accent"/>
          <div className="flex gap-2"><button className="mt-3 h-12 flex-1 bg-accent text-foreground hover:bg-accent/80 transition-colors">{editingId ? "Save changes" : "Publish asset"}</button>{editingId && <button type="button" onClick={cancelEdit} className="mt-3 grid h-12 w-12 place-items-center border border-background/30 hover:bg-background/10" aria-label="Cancel edit"><X size={17}/></button>}</div>
        </div></form>
        <div><div className="mb-5 flex items-end justify-between"><h2 className="text-xl">Published assets</h2><span className="mono text-xs text-background/50">{items.length} pieces</span></div><div className="grid gap-3">{items.map(item => <div key={item.id || item.title} className="flex items-center gap-4 border border-background/15 p-3"><img src={item.image} alt="" className="h-16 w-20 object-cover"/><div className="min-w-0 flex-1"><p className="truncate font-medium">{item.title}</p><p className="text-xs text-background/50">{item.assetType === "video" ? "Video" : "Foto"} · {item.category || "Uncategorized"} · {item.year}</p></div><button onClick={() => edit(item)} aria-label={"Edit " + item.title} className="p-2 text-background/50 hover:text-accent"><Edit3 size={16}/></button><button onClick={() => remove(item)} aria-label={"Delete " + item.title} className="p-2 text-background/50 hover:text-rose-300"><Trash2 size={16}/></button></div>)}</div></div>
      </div>
    </div>
  </main>;
}
