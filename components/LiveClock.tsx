"use client";
import { useEffect, useState } from "react";
export default function LiveClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { const update = () => setNow(new Date()); update(); const timer = window.setInterval(update, 1000); return () => window.clearInterval(timer); }, []);
  const time = now ? new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(now) : "--:--:--";
  const date = now ? new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", weekday: "short", day: "2-digit", month: "short", year: "numeric" }).format(now) : "Loading date";
  return <div className="text-right text-white"><p className="font-custom text-xl leading-none tabular-nums sm:text-2xl">{time}</p><p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-white/70">{date} · Jaipur, IST</p></div>;
}
