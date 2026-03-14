"use client"

import { useDemoStore } from '@/lib/demoStore'
import { Switch } from '@/components/ui/switch'
import { Boxes, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

export function DemoToggle() {
    const { isDemoMode, toggleDemoMode } = useDemoStore()

    return (
        <div className="flex items-center gap-3 bg-muted/30 px-3 py-1.5 rounded-full border border-border/50 transition-all hover:bg-muted/50">
            <div className={cn(
                "flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider",
                isDemoMode ? "text-success" : "text-muted-foreground"
            )}>
                <Boxes className="w-3 h-3" />
                Demo
            </div>
            <Switch
                checked={!isDemoMode}
                onCheckedChange={toggleDemoMode}
                className="data-[state=checked]:bg-primary h-5 w-9"
            />
            <div className={cn(
                "flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider",
                !isDemoMode ? "text-primary" : "text-muted-foreground"
            )}>
                <Zap className="w-3 h-3" />
                Live
            </div>
        </div>
    )
}
