"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import {
    LayoutDashboard,
    PlayCircle,
    History,
    Settings,
    Brain,
    Zap,
    Activity,
    BookOpen,
    Cpu,
    Lock
} from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Scenario Library', href: '/scenarios', icon: BookOpen },
    { name: 'New Run', href: '/run', icon: PlayCircle },
    { name: 'History', href: '/history', icon: History },
    { name: 'Agents', href: '/agents', icon: Brain },
    { name: 'Analytics', href: '/analytics', icon: Activity },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <div className="flex flex-col w-64 border-r border-white/5 bg-black/40 backdrop-blur-xl h-screen sticky top-0">
            {/* Logo */}
            <div className="p-6 flex items-center gap-3">
                <div className="relative">
                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                        <Zap className="w-4 h-4 text-primary fill-primary" />
                    </div>
                    <div className="absolute inset-0 rounded-lg bg-primary/20 blur-sm -z-10" />
                </div>
                <div>
                    <span className="text-sm font-bold tracking-tight gradient-text">ReflexionOS</span>
                    <div className="flex items-center gap-1 mt-0.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                        <span className="text-[9px] text-muted-foreground font-mono uppercase tracking-widest">Agent Active</span>
                    </div>
                </div>
            </div>

            {/* Live status bar */}
            <div className="mx-4 mb-4 px-3 py-2 rounded-lg bg-white/3 border border-white/5 flex items-center gap-2">
                <Cpu className="w-3 h-3 text-improvement" />
                <div className="flex-1">
                    <div className="text-[9px] text-muted-foreground font-mono uppercase tracking-wider">Autonomy Engine</div>
                    <div className="text-[10px] text-improvement font-semibold">ReFlexion v2.0 — Online</div>
                </div>
            </div>

            <nav className="flex-1 px-3 space-y-0.5">
                {navigation.map((item, i) => {
                    const isActive = pathname === item.href
                    return (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                        >
                            <Link
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-all group",
                                    isActive
                                        ? "sidebar-active text-foreground"
                                        : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                                )}
                            >
                                <item.icon className={cn(
                                    "w-4 h-4 transition-colors",
                                    isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                                )} />
                                {item.name}
                                {item.href === '/scenarios' && (
                                    <span className="ml-auto text-[9px] font-bold px-1.5 py-0.5 rounded bg-primary/20 text-primary uppercase tracking-wider">New</span>
                                )}
                            </Link>
                        </motion.div>
                    )
                })}
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-white/5">
                <div className="p-3 rounded-lg bg-gradient-to-br from-indigo-950/50 to-purple-950/30 border border-white/5 mb-3">
                    <div className="text-[9px] text-muted-foreground uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                        <Lock className="w-2.5 h-2.5" />
                        Trust \u0026 Safety by Modulate
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-[10px] font-semibold text-indigo-400">Gemini 2.0</span>
                        <span className="text-muted-foreground/30">·</span>
                        <span className="text-[10px] font-semibold text-purple-400">Airia</span>
                        <span className="text-muted-foreground/30">·</span>
                        <span className="text-[10px] font-semibold text-yellow-400">Lightdash</span>
                    </div>
                </div>
                <button className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground w-full rounded-lg hover:bg-white/5 transition-all">
                    <Settings className="w-4 h-4" />
                    Settings
                </button>
            </div>
        </div>
    )
}
