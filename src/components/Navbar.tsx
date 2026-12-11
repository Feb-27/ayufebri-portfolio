import { Menu, X } from "lucide-react";
import { useState } from "react";
import { nav, site } from "@/data/config";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="fixed top-0 z-40 w-full bg-background/80 backdrop-blur-md border-b border-foreground/10">
    <div className="container-mono flex h-20 items-center justify-between">
      <a href="#top" className="group inline-flex items-center gap-3 font-display text-lg font-semibold tracking-tight" aria-label="Ayu Febri home"><span className="grid h-9 w-9 place-items-center rounded-full border border-foreground transition-colors group-hover:bg-accent"><svg viewBox="0 0 36 36" aria-hidden="true" className="h-7 w-7"><path d="M8 27 16.5 8h3L28 27M11.5 20h13M21 8h3.5a5 5 0 0 1 0 10H21v9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span>{site.name}</span></a>
      <nav className="hidden md:flex items-center gap-8 text-sm">{nav.map((item) => <a key={item.href} href={item.href} className="hover:text-rose-500 transition-colors">{item.label}</a>)}</nav>
      <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <nav className="md:hidden container-mono pb-6 grid gap-4 text-lg">{nav.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}</nav>}
  </header>;
}
