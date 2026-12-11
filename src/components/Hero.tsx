import { ArrowDownRight } from "lucide-react";
import { site } from "@/data/config";
export default function Hero() {
  return <section id="top" className="container-mono min-h-[760px] pt-36 pb-24 flex flex-col justify-between">
    <div className="flex items-start justify-between gap-6"><p className="reveal mono text-[11px] uppercase tracking-widest text-muted-foreground">Creative studio<br/>based in Indonesia</p><div className="reveal hidden sm:block float rounded-full bg-accent px-5 py-3 mono text-[11px] leading-tight">Currently<br/><span className="font-bold">available</span><br/>for projects</div></div>
    <div className="mt-20"><p className="reveal mono mb-5 text-xs uppercase tracking-[.25em] text-rose-600">Hello, I’m Ayu</p><h1 className="reveal max-w-6xl text-[clamp(3.8rem,11vw,10rem)] font-medium leading-[.86] tracking-[-.08em] text-balance">{site.name}<span className="text-rose-500">.</span></h1><div className="mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-8"><p className="reveal max-w-md text-xl leading-snug text-balance">{site.bio}</p><a href="#projects" className="reveal group inline-flex items-center gap-3 text-sm font-medium">Scroll to explore <span className="grid h-11 w-11 place-items-center rounded-full border border-foreground group-hover:bg-accent transition-colors"><ArrowDownRight size={18}/></span></a></div></div>
    <div className="reveal mt-20 overflow-hidden border-y border-foreground/20 py-3"><div className="marquee flex w-max gap-10 mono text-[10px] uppercase tracking-[.3em] text-muted-foreground"><span>Photography ✳ Film ✳ Art direction ✳ Digital experiences ✳</span><span>Photography ✳ Film ✳ Art direction ✳ Digital experiences ✳</span></div></div>
  </section>;
}
