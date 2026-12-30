import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/footer";
import Navbar from "@/components/Navbar";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "@/components/theme-provider";
import FractalTree from "@/components/ui/fractal-tree";
import RightDock from "@/components/RightDock";
import { Toaster } from "sonner";
import localFont from "next/font/local";

const instrumentSerif = localFont({
  src: "../public/fonts/InstrumentSerif-Regular.ttf",
  variable: "--font-instrument-serif",
  display: "swap",
});
export const metadata:Metadata={title:"Kanishk Jain | AI & Software Engineer",description:"Kanishk Jain, Computer Science and Artificial Intelligence undergraduate building multi-agent AI systems, RAG pipelines and full-stack software.",metadataBase:new URL("https://knyshk-portfolio.netlify.app"),openGraph:{title:"Kanishk Jain | AI & Software Engineer",description:"Building multi-agent AI systems, RAG pipelines and full-stack software.",siteName:"Kanishk Jain",type:"website"},twitter:{card:"summary_large_image",title:"Kanishk Jain | AI & Software Engineer",description:"Building multi-agent AI systems, RAG pipelines and full-stack software."}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body className={`${instrumentSerif.className} antialiased bg-neutral-50 dark:bg-neutral-950 transition-colors duration-300 [--pattern-fg:var(--color-neutral-200)]`}><ThemeProvider attribute="class" defaultTheme="system" enableSystem><Analytics/><SpeedInsights/><FractalTree/><Navbar/><RightDock/><main className="relative z-10 min-h-screen">{children}</main><Footer/><Toaster/></ThemeProvider></body></html>}
