import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useWallet } from '../context/WalletContext'
import { Shield, Zap, Lock, Award, ArrowRight, TrendingUp, Activity, CheckCircle2, AlertTriangle, IndianRupee, Calendar, Layers, ChevronRight, Wifi, Sparkles } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

const EARNINGS = [
  { day: 'Mar 1', e: 902 }, { day: 'Mar 5', e: 871 }, { day: 'Mar 10', e: 1014 },
  { day: 'Mar 15', e: 899 }, { day: 'Mar 19', e: 1108 }, { day: 'Mar 20', e: 463 },
  { day: 'Mar 22', e: 405 }, { day: 'Mar 25', e: 201 }, { day: 'Mar 27', e: 1559 }, { day: 'Mar 30', e: 1352 },
]

const ACTIVITY = [
  { text: 'Gig Passport minted on Polygon Mumbai', time: '2 hours ago', ok: true },
  { text: 'Slump Shield activated — ₹15,000 payout unlocked', time: '5 hours ago', ok: false },
  { text: 'EPF eligibility reached — 6 months threshold', time: '1 day ago', ok: true },
  { text: 'Slump Survivor Badge #001 minted', time: '2 days ago', ok: true },
]

const ACTIONS = [
  { label: 'Gig Passport', desc: 'On-chain identity', icon: Shield, path: '/passport', color: '#F59E0B' },
  { label: 'Slump Shield', desc: 'AI risk analysis', icon: Zap, path: '/slump-shield', color: '#60A5FA' },
  { label: 'Benefits', desc: 'Eligibility check', icon: Lock, path: '/benefits', color: '#A78BFA' },
  { label: 'NFT Badges', desc: 'Achievements', icon: Award, path: '/nft-badges', color: '#34D399' },
]

const Tooltip_ = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-zinc-800/90 backdrop-blur border border-white/10 px-3 py-2 rounded-xl text-xs mono">
      <p className="text-amber-400">₹{payload[0].value.toLocaleString()}</p>
    </div>
  )
}

function BentoCard({ children, className = '', style = {} }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className={`relative overflow-hidden rounded-2xl border border-white/[0.06] bg-[#101013] ${className}`}
      style={style}>
      {children}
    </motion.div>
  )
}

export default function Dashboard() {
  const { account, connectWallet, isConnecting } = useWallet()
  const [time, setTime] = useState(new Date())
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t) }, [])

  const hour = time.getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="pt-20 min-h-screen px-5 pb-16">
      <div className="max-w-6xl mx-auto">

        {/* Top bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mt-8 mb-6 gap-4">
          <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <p className="mono text-xs text-zinc-600 mb-1">
              {time.toLocaleDateString('en-IN', { weekday: 'long', day: '2-digit', month: 'long' })}
            </p>
            <h1 style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, letterSpacing: '-0.03em', fontSize: 'clamp(24px,4vw,36px)' }}>
              <span className="text-zinc-500">{greeting}, </span>
              <span className="text-white">Worker</span>
            </h1>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-white/[0.06] bg-[#101013]">
            <div className={`w-2 h-2 rounded-full ${account ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-700'}`} />
            {account
              ? <div><p className="mono text-xs text-amber-400">{account.slice(0,8)}...{account.slice(-4)}</p><p className="mono text-xs text-zinc-700">Polygon Mumbai</p></div>
              : <button onClick={connectWallet} disabled={isConnecting} className="mono text-xs text-zinc-400 hover:text-white transition-colors">
                  {isConnecting ? 'Connecting...' : 'Connect wallet →'}
                </button>}
          </motion.div>
        </div>

        {/* Alert */}
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="mb-5 px-4 py-3 rounded-xl border border-red-500/20 bg-red-500/[0.04] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0" />
            <div>
              <span className="text-xs mono text-red-400 font-500">Income slump detected</span>
              <span className="text-xs mono text-zinc-600 ml-2">Days 20–25 dropped 78% below average</span>
            </div>
          </div>
          <Link to="/slump-shield" className="mono text-xs text-red-400 hover:text-red-300 flex items-center gap-1 flex-shrink-0">
            Fix <ArrowRight className="w-3 h-3" />
          </Link>
        </motion.div>

        {/* ── Bento grid ── */}
        <div className="grid grid-cols-12 gap-3">

          {/* Stat 1 */}
          {[
            { label: 'Total earnings', value: '₹30,213', sub: '+12% this month', icon: IndianRupee, delay: 0.1 },
            { label: 'Days worked', value: '28 / 30', sub: 'March 2026', icon: Calendar, delay: 0.15 },
            { label: 'Platforms', value: '3', sub: 'Swiggy · Uber · Zomato', icon: Layers, delay: 0.2 },
            { label: 'Passport', value: 'Active', sub: 'Polygon Mumbai', icon: Shield, delay: 0.25 },
          ].map((s, i) => (
            <BentoCard key={i} className="col-span-6 md:col-span-3 p-5" style={{ transitionDelay: `${s.delay}s` }}>
              <div className="flex items-start justify-between mb-4">
                <div className="w-8 h-8 rounded-lg bg-zinc-800 border border-white/[0.06] flex items-center justify-center">
                  <s.icon className="w-4 h-4 text-amber-500" />
                </div>
                <TrendingUp className="w-3.5 h-3.5 text-zinc-700" />
              </div>
              <p style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 22, letterSpacing: '-0.03em', color: '#F4F4F5' }}>{s.value}</p>
              <p className="mono text-xs text-zinc-500 mt-0.5">{s.label}</p>
              <p className="mono text-xs text-amber-500/70 mt-0.5">{s.sub}</p>
            </BentoCard>
          ))}

          {/* Earnings chart — wide */}
          <BentoCard className="col-span-12 md:col-span-8 p-5" style={{ transitionDelay: '0.3s' }}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="mono text-xs text-zinc-500">Earnings overview</p>
                <p className="mono text-xs text-zinc-700 mt-0.5">March 2026 · 10 data points</p>
              </div>
              <div className="flex items-center gap-3 mono text-xs">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-400" />Normal</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-400" />Slump</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={170}>
              <AreaChart data={EARNINGS} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="eGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1C1C1F" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: '#52525B', fontSize: 9, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#52525B', fontSize: 9, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                <Tooltip content={<Tooltip_ />} />
                <Area type="monotone" dataKey="e" stroke="#F59E0B" strokeWidth={2} fill="url(#eGrad)"
                  dot={(p) => <circle key={p.payload.day} cx={p.cx} cy={p.cy} r={3.5}
                    fill={p.payload.e < 600 ? '#EF4444' : '#F59E0B'} stroke="#08080A" strokeWidth={1.5} />} />
              </AreaChart>
            </ResponsiveContainer>
          </BentoCard>

          {/* Protection score */}
          <BentoCard className="col-span-12 md:col-span-4 p-5 flex flex-col" style={{ transitionDelay: '0.35s' }}>
            <p className="mono text-xs text-zinc-500 mb-5">Protection score</p>
            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="relative w-32 h-32 mb-4 float">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#1C1C1F" strokeWidth="7" />
                  <circle cx="50" cy="50" r="38" fill="none" stroke="url(#scoreGrad)" strokeWidth="7"
                    strokeDasharray={`${2 * Math.PI * 38 * 0.5} ${2 * Math.PI * 38}`} strokeLinecap="round" />
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop stopColor="#F59E0B" /><stop offset="1" stopColor="#FBBF24" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 28, color: '#F59E0B', letterSpacing: '-0.04em' }}>50</span>
                  <span className="mono text-xs text-zinc-600">/ 100</span>
                </div>
              </div>
              <p className="mono text-xs text-amber-400 font-500 mb-1">Partially protected</p>
              <p className="mono text-xs text-zinc-600 text-center">EPF + ESI eligible · Gratuity pending</p>
            </div>
            <Link to="/benefits" className="mt-4 mono text-xs text-zinc-500 hover:text-amber-400 flex items-center justify-center gap-1 transition-colors">
              View full breakdown <ChevronRight className="w-3 h-3" />
            </Link>
          </BentoCard>

          {/* Quick actions */}
          <BentoCard className="col-span-12 p-5" style={{ transitionDelay: '0.4s' }}>
            <p className="mono text-xs text-zinc-500 mb-4">Quick actions</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {ACTIONS.map((a, i) => (
                <Link key={i} to={a.path}
                  className="group relative overflow-hidden rounded-xl p-4 border border-white/[0.05] bg-[#18181C] card-lift">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{ background: `radial-gradient(200px at 50% 0%, ${a.color}10, transparent)` }} />
                  <div className="w-8 h-8 rounded-lg mb-3 flex items-center justify-center" style={{ background: a.color + '15', border: `1px solid ${a.color}25` }}>
                    <a.icon className="w-4 h-4" style={{ color: a.color }} />
                  </div>
                  <p className="text-sm text-white font-500 mb-0.5" style={{ fontFamily: 'Bricolage Grotesque', letterSpacing: '-0.01em' }}>{a.label}</p>
                  <p className="mono text-xs text-zinc-600">{a.desc}</p>
                  <div className="flex items-center gap-1 mt-3 mono text-xs opacity-0 group-hover:opacity-100 transition-all duration-300" style={{ color: a.color }}>
                    Open <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              ))}
            </div>
          </BentoCard>

          {/* Activity */}
          <BentoCard className="col-span-12 md:col-span-7 p-5" style={{ transitionDelay: '0.45s' }}>
            <div className="flex items-center justify-between mb-4">
              <p className="mono text-xs text-zinc-500">Recent activity</p>
              <Activity className="w-4 h-4 text-zinc-700" />
            </div>
            {ACTIVITY.map((item, i) => (
              <div key={i} className="flex items-start gap-3 py-3 border-b border-white/[0.04] last:border-0">
                <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${item.ok ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                <div className="flex-1">
                  <p className="text-xs mono text-zinc-300">{item.text}</p>
                  <p className="text-xs mono text-zinc-600 mt-0.5">{item.time}</p>
                </div>
                {item.ok ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" /> : <AlertTriangle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />}
              </div>
            ))}
          </BentoCard>

          {/* India Policy card */}
          <BentoCard className="col-span-12 md:col-span-5 p-6 flex flex-col justify-between" style={{ transitionDelay: '0.5s', background: 'linear-gradient(135deg, #101013, #141410)' }}>
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-5 float">
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <p style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 700, fontSize: 18, letterSpacing: '-0.025em', color: '#F4F4F5', marginBottom: 8 }}>
                India's Social<br />Security 2020
              </p>
              <p className="mono text-xs text-zinc-600 leading-relaxed mb-5">
                Gig workers will soon have the same protections as salaried employees. We are the missing tech infrastructure.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="mono text-xs text-emerald-400">Activating 2026</span>
            </div>
          </BentoCard>
        </div>
      </div>
    </div>
  )
}
