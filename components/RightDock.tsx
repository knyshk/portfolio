"use client";
import { useState } from "react";
import { Menu, X, House, FolderKanban, BriefcaseBusiness, BrainCircuit, GraduationCap, FlaskConical, Github, Mail } from "lucide-react";
const items = [
  { label: "Home", href: "#top", icon: House }, { label: "Projects", href: "#projects", icon: FolderKanban },
  { label: "Experience", href: "#experience", icon: BriefcaseBusiness }, { label: "Expertise", href: "#expertise", icon: BrainCircuit },
  { label: "Education", href: "#education", icon: GraduationCap }, { label: "Research", href: "#research", icon: FlaskConical },
  { label: "GitHub activity", href: "#activity", icon: Github }, { label: "Contact", href: "#contact", icon: Mail },
];
export default function RightDock() {
 const [open,setOpen]=useState(false);
 return <aside className="fixed right-3 top-1/2 z-[60] hidden -translate-y-1/2 md:block" aria-label="Page navigation"><div className="flex flex-col items-center gap-1 rounded-2xl border border-neutral-200/80 bg-white/85 p-2 shadow-lg shadow-black/5 backdrop-blur-xl dark:border-neutral-800 dark:bg-neutral-950/85"><button type="button" onClick={()=>setOpen(!open)} aria-label={open?"Close page navigation":"Open page navigation"} aria-expanded={open} className="mb-1 flex h-9 w-9 items-center justify-center rounded-xl text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white">{open?<X size={17}/>:<Menu size={17}/>}</button>{open&&<div className="mb-1 h-px w-6 bg-neutral-200 dark:bg-neutral-700"/>}{items.map(({label,href,icon:Icon})=><a key={href} href={href} title={label} aria-label={label} onClick={()=>setOpen(false)} className={`flex h-9 w-9 items-center justify-center rounded-xl transition hover:bg-neutral-100 hover:text-neutral-950 dark:hover:bg-neutral-800 dark:hover:text-white ${open?"text-neutral-700 dark:text-neutral-200":"text-neutral-400 dark:text-neutral-500"}`}><Icon size={16} strokeWidth={1.7}/></a>)}</div></aside>;
}
