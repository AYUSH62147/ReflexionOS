"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  XCircle,
  RefreshCcw,
  Zap,
  TrendingUp,
  Brain,
  Shield
} from "lucide-react"
import { ImprovementChart } from '@/components/ImprovementChart'
import Link from 'next/link'

const metrics = [
  { label: 'Total Runs', value: '128', delta: '+12%', up: true, icon: Zap, color: 'text-primary' },
  { label: 'Success Rate', value: '84.2%', delta: '+2.1%', up: true, icon: CheckCircle2, color: 'text-success' },
  { label: 'Avg. Improvement', value: '+28%', delta: '+5%', up: true, icon: RefreshCcw, color: 'text-improvement' },
  { label: 'Failed Traces', value: '12', delta: '-3%', up: false, icon: XCircle, color: 'text-failure' },
]

const recentRuns = [
  { id: 'run-8f2a', agent: 'LogicSolver-v2', task: 'Q3 Revenue Analysis', status: 'Improved', score: 0.92, time: '2m ago', statusColor: 'text-success border-success/30 bg-success/10' },
  { id: 'run-3c1b', agent: 'ResearchBot', task: 'Analyze market trends...', status: 'Failed', score: 0.12, time: '15m ago', statusColor: 'text-failure border-failure/30 bg-failure/10' },
  { id: 'run-9d4e', agent: 'LogicSolver-v2', task: 'Code Review: auth module', status: 'Improved', score: 0.89, time: '42m ago', statusColor: 'text-success border-success/30 bg-success/10' },
  { id: 'run-7a2f', agent: 'SecurityBot', task: 'AWS IAM policy audit', status: 'Running', score: null, time: '1m ago', statusColor: 'text-primary border-primary/30 bg-primary/10' },
]

export default function Home() {
  return (
    <div className="space-y-6">
      {/* Hero banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-indigo-950/50 via-slate-950 to-purple-950/30 p-6"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.2),transparent_70%)]" />
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-xs font-mono text-success uppercase tracking-widest">System Online</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight gradient-text">ReflexionOS</h1>
            <p className="text-sm text-muted-foreground mt-1">Autonomous self-improving agent platform</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5">
              <Shield className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-[10px] font-semibold text-indigo-400">Airia Eval</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5">
              <Brain className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-[10px] font-semibold text-purple-400">Gemini 2.0</span>
            </div>
            <Link
              href="/scenarios"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/20 border border-primary/30 text-primary text-xs font-semibold hover:bg-primary/30 transition-all"
            >
              <Zap className="w-3.5 h-3.5" />
              Launch Scenario
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map(({ label, value, delta, up, icon: Icon, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card className="glass rounded-xl border-white/5">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{label}</CardTitle>
                <Icon className={`h-4 w-4 ${color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                <div className={`flex items-center text-xs mt-1 ${up ? 'text-success' : 'text-failure'}`}>
                  {up ? <ArrowUpRight className="mr-1 h-3 w-3" /> : <ArrowDownRight className="mr-1 h-3 w-3" />}
                  {delta}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Improvement trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <Card className="glass rounded-xl border-white/5">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-success" />
                Score Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ImprovementChart />
            </CardContent>
          </Card>
        </motion.div>

        {/* Autonomy score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="glass rounded-xl border-white/5 col-span-1">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Brain className="w-4 h-4 text-improvement" />
                Autonomy Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2 mb-3">
                <div className="text-4xl font-bold gradient-text">94</div>
                <div className="text-muted-foreground text-sm mb-1">/100</div>
              </div>
              <div className="space-y-2">
                {[
                  { label: 'Self-correction rate', value: 92 },
                  { label: 'Memory utilization', value: 88 },
                  { label: 'Zero-intervention runs', value: 96 },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
                      <span>{label}</span><span>{value}%</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full">
                      <motion.div
                        className="h-full bg-improvement rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${value}%` }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tool integrations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          <Card className="glass rounded-xl border-white/5 col-span-1">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Shield className="w-4 h-4 text-indigo-400" />
                Integrations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: 'Gemini 2.0 Flash', status: 'Active', role: 'ReAct Agent Loop', color: 'text-indigo-400', dot: 'bg-indigo-400' },
                { name: 'Airia Enterprise', status: 'Active', role: 'AI-Powered Evaluation', color: 'text-purple-400', dot: 'bg-purple-400' },
                { name: 'Modulate Shield', status: 'Active', role: 'Safety \u0026 Policy Auditing', color: 'text-failure', dot: 'bg-failure' },
                { name: 'Lightdash BI', status: 'Active', role: 'Advanced Multi-Run Analytics', color: 'text-yellow-400', dot: 'bg-yellow-400' },
                { name: 'ReactFlow', status: 'Active', role: 'Reasoning Visualization', color: 'text-cyan-400', dot: 'bg-cyan-400' },
              ].map(({ name, status, role, color, dot }) => (
                <div key={name} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/3 border border-white/5 group hover:bg-white/5 transition-all">
                  <div className={`w-1.5 h-1.5 rounded-full ${dot} animate-pulse`} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white tracking-wide">{name}</span>
                      {name === 'Lightdash BI' && (
                        <a href="/api/lightdash/metrics" target="_blank" className="text-[10px] text-yellow-400 hover:underline flex items-center gap-1">
                          View API <ArrowUpRight className="w-2 h-2" />
                        </a>
                      )}
                    </div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">{role}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Runs Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="glass rounded-xl border-white/5">
          <CardHeader>
            <CardTitle className="text-sm">Recent Agent Runs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative w-full overflow-auto">
              <table className="w-full caption-bottom text-sm">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="h-10 px-4 text-left align-middle text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Run ID</th>
                    <th className="h-10 px-4 text-left align-middle text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Agent</th>
                    <th className="h-10 px-4 text-left align-middle text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Task</th>
                    <th className="h-10 px-4 text-left align-middle text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                    <th className="h-10 px-4 text-left align-middle text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Score</th>
                    <th className="h-10 px-4 text-left align-middle text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {recentRuns.map((run, i) => (
                    <motion.tr
                      key={run.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.55 + i * 0.05 }}
                      className="border-b border-white/5 hover:bg-white/3 transition-colors"
                    >
                      <td className="p-4 align-middle font-mono text-xs text-muted-foreground">{run.id}</td>
                      <td className="p-4 align-middle text-xs font-medium">{run.agent}</td>
                      <td className="p-4 align-middle text-xs max-w-[180px] truncate text-muted-foreground">{run.task}</td>
                      <td className="p-4 align-middle">
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${run.statusColor}`}>
                          {run.status}
                        </span>
                      </td>
                      <td className="p-4 align-middle text-xs font-mono">
                        {run.score !== null ? (
                          <span className={run.score >= 0.8 ? 'text-success' : run.score >= 0.5 ? 'text-yellow-400' : 'text-failure'}>
                            {run.score.toFixed(2)}
                          </span>
                        ) : '—'}
                      </td>
                      <td className="p-4 align-middle text-xs text-muted-foreground">{run.time}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
