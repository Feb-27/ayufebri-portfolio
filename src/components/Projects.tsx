import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { projects as starterProjects, type Project } from "@/data/config";
import { fetchProjects } from "@/lib/portfolioApi";

export default function Projects() {
  const [items, setItems] = useState<Project[]>(starterProjects);
  const [active, setActive] = useState<Project | null>(null);
  useEffect(() => {
    fetchProjects().then(setItems).catch(() => {
      try {
        const saved = localStorage.getItem("ayu-projects");
        setItems(saved ? JSON.parse(saved) as Project[] : starterProjects);
      } catch { setItems(starterProjects); }
    });
  }, []);
  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [active]);
  return <section id="projects" className="container-mono py-28 md:py-36">
    <div className="mb-14 flex items-end justify-between gap-6">
      <div><p className="reveal mono mb-3 text-xs uppercase tracking-[.25em] text-rose-600">Selected work</p><h2 className="reveal text-5xl tracking-[-.06em] md:text-7xl">A few things<br/><span className="text-muted-foreground">I have made.</span></h2></div>
      <p className="hidden md:block mono text-[10px] uppercase text-muted-foreground">Click a piece<br/>to preview</p>
    </div>
    <div className="project-grid">
      {items.map((p, i) => <button key={p.id || p.title} onClick={() => setActive(p)} className="project-card reveal group rounded-xl border border-foreground/10 bg-card/80 p-3 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-foreground/30 hover:shadow-md" style={{ transitionDelay: (i * 80) + "ms" }}>
        <div className="project-preview relative overflow-hidden rounded-md bg-foreground/5">
          {p.assetType === "video" && p.video ? <video muted playsInline preload="metadata" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"><source src={p.video} type="video/mp4"/></video> : p.image ? <img src={p.image} alt={p.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"/> : null}
          <div className="absolute inset-0 bg-foreground/0 transition-colors group-hover:bg-foreground/10"/>
          <span className="absolute bottom-3 right-3 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-accent opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight size={17}/></span>
        </div>
        <div className="px-1 pb-1 pt-4">
          <div className="flex items-start justify-between gap-3"><div><h3 className="text-lg font-medium">{p.title}</h3><p className="mt-1 text-[10px] uppercase tracking-wide text-muted-foreground">{p.category}</p></div><span className="mono pt-1 text-[10px] text-muted-foreground">{p.year}</span></div>
          <p className="mt-3 h-10 overflow-hidden text-xs leading-5 text-muted-foreground">{p.description}</p>
        </div>
      </button>)}
    </div>
    {active && <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/45 p-4 backdrop-blur-md md:p-8" onClick={() => setActive(null)}>
      <div className="flex max-h-[86vh] max-w-[760px] flex-col items-center justify-center" onClick={e => e.stopPropagation()}>
        <div className="flex max-h-[560px] max-w-[720px] items-center justify-center overflow-hidden rounded-md bg-background/5 p-2">{active.assetType === "video" && active.video ? <video controls autoPlay playsInline className="block w-auto object-contain" style={{ maxWidth: "min(680px, 72vw)", maxHeight: "min(520px, 62vh)" }}><source src={active.video} type="video/mp4"/></video> : active.image ? <img src={active.image} alt={active.title} className="block w-auto object-contain" style={{ maxWidth: "min(680px, 72vw)", maxHeight: "min(520px, 62vh)" }}/> : null}</div>
        <button onClick={() => setActive(null)} aria-label="Close preview" className="mt-4 grid h-10 w-10 place-items-center rounded-full bg-background text-foreground shadow-md transition-transform hover:scale-105"><X size={20}/></button>
      </div>
    </div>}
  </section>;
}
