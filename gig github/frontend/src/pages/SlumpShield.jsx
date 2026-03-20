import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Zap, Upload, AlertTriangle, CheckCircle2, TrendingDown, TrendingUp, Activity, Brain, Shield, RefreshCw, ChevronDown, Loader2 } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'

function parseCSV(text) {
  const lines = text.trim().split('\n')
  const headers = lines[0].split(',').map(h => h.trim())
  return lines.slice(1).map((line, i) => {
    const vals = line.split(',')
    const obj = {}
    headers.forEach((h, j) => obj[h] = vals[j]?.trim())
    return {
      day: i + 1,
      date: obj['Date'] || obj['date'] || `Day ${i + 1}`,
      earnings: parseFloat(obj['Earnings_INR'] || obj['Total_Daily_Earnings'] || obj['earnings'] || 0),
      platform: obj['Platform'] || obj['platform'] || '',
      demand: obj['Demand_Level'] || obj['demand'] || ''
    }
  }).filter(r => !isNaN(r.earnings))
}

const MOCK_CSV = `Date,Platform,Earnings_INR,Hours_Worked,Demand_Level,Total_Daily_Earnings
2026-03-01,Swiggy,902,11,Medium,902
2026-03-05,Uber,871,10,Medium,871
2026-03-10,Swiggy,1014,11,High,1014
2026-03-15,Zomato,899,10,Medium,899
2026-03-19,Swiggy,1108,11,High,1108
2026-03-20,Uber,463,5,Low,463
2026-03-22,Swiggy,405,5,Low,405
2026-03-25,Uber,201,5,Low,201
2026-03-27,Zomato,1559,11,High,1559
2026-03-30,Zomato,1352,10,High,1352`

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="bg-zinc-800 border border-white/10 rounded-lg px-3 py-2 text-xs font-mono">
      <p className="text-amber-400 mb-0.5">{d.date}</p>
      <p className="text-white">₹{d.earnings.toLocaleString()}</p>
      {d.platform && <p className="text-zinc-500">{d.platform}</p>}
      {d.demand && <p className={d.demand === 'Low' ? 'text-red-400' : d.demand === 'High' ? 'text-emerald-400' : 'text-amber-400'}>{d.demand} demand</p>}
    </div>
  )
}

export default function SlumpShield() {
  const [data, setData] = useState(null)
  const [result, setResult] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [showAI, setShowAI] = useState(false)
  const fileRef = useRef()

  const loadMock = () => { setData(parseCSV(MOCK_CSV)); setResult(null); toast.success('Demo data loaded — 10 days of earnings') }

  const handleFile = (e) => {
    const file = e.target.files[0]; if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const parsed = parseCSV(ev.target.result)
        if (!parsed.length) return toast.error('Could not parse CSV')
        setData(parsed); setResult(null); toast.success(`Loaded ${parsed.length} days of data`)
      } catch { toast.error('Invalid CSV format') }
    }
    reader.readAsText(file)
  }

  const analyze = async () => {
    if (!data) return
    setAnalyzing(true)
    try {
      const res = await axios.post('/api/slump/predict', {
        earnings: data.map(d => d.earnings),
        platforms: [...new Set(data.map(d => d.platform).filter(Boolean))],
        workerName: 'Demo Worker'
      })
      setResult(res.data); setShowAI(false); toast.success('Analysis complete')
    } catch { toast.error('Analysis failed. Is backend running?') }
    finally { setAnalyzing(false) }
  }

  const avg = data ? Math.round(data.reduce((s, d) => s + d.earnings, 0) / data.length) : 0
  const slumpThreshold = avg * 0.6
  const riskLevel = result?.riskScore?.level
  const riskColor = riskLevel === 'CRITICAL' ? '#EF4444' : riskLevel === 'HIGH' ? '#F97316' : riskLevel === 'MODERATE' ? '#EAB308' : '#10B981'

  return (
    <div className="pt-20 min-h-screen px-5 pb-16">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-10 mt-8">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-7 h-7 rounded-md bg-blue-500 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs font-mono text-zinc-500">AI Income Protection System</span>
          </div>
          <h1 className="font-display font-800 text-4xl tracking-tight mb-1">
            <span className="text-white">Slump </span><span className="text-blue-400">Shield</span>
          </h1>
          <p className="text-zinc-500 text-sm font-mono">AI predicts income crashes before they happen. Instant micro-insurance activation.</p>
        </motion.div>

        {/* Upload */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {[
            { icon: Upload, label: 'Upload CSV', sub: 'earnings data, 30+ days', action: () => fileRef.current.click(), accent: 'blue' },
            { icon: Activity, label: 'Use demo data', sub: '10 days with clear slump', action: loadMock, accent: 'amber' },
          ].map((card, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <div onClick={card.action}
                className={`bg-zinc-900 border border-dashed border-zinc-700 hover:border-${card.accent}-500/40 rounded-xl p-8 text-center cursor-pointer transition-all group`}>
                <card.icon className={`w-7 h-7 text-zinc-600 group-hover:text-${card.accent}-400 mx-auto mb-3 transition-colors`} />
                <p className="text-sm font-mono text-zinc-400 group-hover:text-white transition-colors">{card.label}</p>
                <p className="text-xs font-mono text-zinc-600 mt-1">{card.sub}</p>
                <input ref={card.action === (() => fileRef.current.click()) ? fileRef : null} type="file" accept=".csv" className="hidden" onChange={handleFile} />
              </div>
            </motion.div>
          ))}
          <input ref={fileRef} type="file" accept=".csv" className="hidden" onChange={handleFile} />
        </div>

        <AnimatePresence>
          {data && (
            <motion.div key="chart" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {/* Mini stats */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[
                  { label: 'Days loaded', value: data.length },
                  { label: 'Avg daily (₹)', value: avg.toLocaleString() },
                  { label: 'Total (₹)', value: data.reduce((s,d) => s+d.earnings, 0).toLocaleString() },
                ].map((s, i) => (
                  <div key={i} className="bg-zinc-900 border border-white/[0.06] rounded-xl p-4">
                    <p className="font-display font-800 text-xl text-white tracking-tight">{s.value}</p>
                    <p className="text-xs font-mono text-zinc-500 mt-1">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Chart */}
              <div className="bg-zinc-900 border border-white/[0.06] rounded-xl p-5 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs font-mono text-zinc-500">Earnings timeline</p>
                  <div className="flex items-center gap-3 text-xs font-mono">
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-amber-400 rounded-full" />Normal</span>
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-red-400 rounded-full" />Slump</span>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                    <defs>
                      <linearGradient id="sGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f1f23" />
                    <XAxis dataKey="day" tick={{ fill: '#52525B', fontSize: 9, fontFamily: 'monospace' }} />
                    <YAxis tick={{ fill: '#52525B', fontSize: 9, fontFamily: 'monospace' }} />
                    <Tooltip content={<CustomTooltip />} />
                    <ReferenceLine y={slumpThreshold} stroke="#EF4444" strokeDasharray="5 5"
                      label={{ value: 'Slump line', fill: '#EF4444', fontSize: 10, fontFamily: 'monospace' }} />
                    <Area type="monotone" dataKey="earnings" stroke="#F59E0B" strokeWidth={1.5} fill="url(#sGrad)"
                      dot={(props) => {
                        const { cx, cy, payload } = props
                        return <circle key={payload.day} cx={cx} cy={cy} r={3} fill={payload.earnings < slumpThreshold ? '#EF4444' : '#F59E0B'} stroke="none" />
                      }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {!result && (
                <button onClick={analyze} disabled={analyzing}
                  className="w-full flex items-center justify-center gap-3 py-4 mb-4 bg-blue-500/10 border border-blue-500/30 rounded-xl text-blue-400 font-display font-700 tracking-tight hover:bg-blue-500/15 transition-all disabled:opacity-50">
                  {analyzing
                    ? <><Loader2 className="w-5 h-5 animate-spin" />Analyzing...</>
                    : <><Brain className="w-5 h-5" />Run AI Slump Analysis</>}
                </button>
              )}

              <AnimatePresence>
                {result && (
                  <motion.div key="results" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                    {/* Risk card */}
                    <div className="bg-zinc-900 border rounded-xl p-6" style={{ borderColor: riskColor + '30' }}>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          {riskLevel === 'LOW'
                            ? <CheckCircle2 className="w-6 h-6" style={{ color: riskColor }} />
                            : <AlertTriangle className="w-6 h-6" style={{ color: riskColor }} />}
                          <div>
                            <p className="font-display font-800 text-xl tracking-tight" style={{ color: riskColor }}>{riskLevel} Risk</p>
                            <p className="text-xs font-mono text-zinc-500">Income instability score</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-display font-800 text-4xl tracking-tight" style={{ color: riskColor }}>{result.riskScore.score}</p>
                          <p className="text-xs font-mono text-zinc-500">/ 100</p>
                        </div>
                      </div>
                      <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden mb-4">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${result.riskScore.score}%` }} transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full rounded-full" style={{ background: riskColor }} />
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                          { label: 'Avg daily', value: `₹${result.riskScore.avg?.toLocaleString()}` },
                          { label: 'Volatility', value: `${result.riskScore.coefficientOfVariation}%` },
                          { label: 'Low income days', value: `${result.riskScore.lowDaysPercent}%` },
                          { label: 'Recommendation', value: result.recommendation === 'ACTIVATE_SLUMP_SHIELD' ? '🔴 Activate' : '🟢 Monitor' },
                        ].map((s, i) => (
                          <div key={i} className="bg-zinc-800 rounded-lg p-3 border border-white/[0.04]">
                            <p className="text-xs font-mono text-zinc-500 mb-1">{s.label}</p>
                            <p className="text-sm font-mono text-white font-500">{s.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Slump Shield activated */}
                    {result.recommendation === 'ACTIVATE_SLUMP_SHIELD' && (
                      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
                        className="bg-red-500/[0.04] border border-red-500/20 rounded-xl p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0">
                            <Zap className="w-5 h-5 text-red-400" />
                          </div>
                          <div className="flex-1">
                            <p className="font-display font-700 text-red-400 mb-1">Slump Shield Activated</p>
                            <p className="text-zinc-400 text-sm font-mono leading-relaxed mb-4">Income instability detected. Peer pool micro-insurance triggered.</p>
                            <div className="bg-zinc-900 border border-white/[0.06] rounded-xl p-4 inline-block">
                              <p className="text-xs font-mono text-zinc-500 mb-1">Instant payout unlocked</p>
                              <p className="font-display font-800 text-2xl text-emerald-400 tracking-tight">₹{result.suggestedInsuranceAmount?.toLocaleString()}</p>
                              <p className="text-xs font-mono text-zinc-500 mt-1">Based on 15-day income average</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* AI Advice */}
                    <div className="bg-zinc-900 border border-white/[0.06] rounded-xl overflow-hidden">
                      <button onClick={() => setShowAI(!showAI)}
                        className="w-full flex items-center justify-between p-5 hover:bg-zinc-800/50 transition-all">
                        <div className="flex items-center gap-3">
                          <Brain className="w-4 h-4 text-blue-400" />
                          <span className="font-mono text-sm text-zinc-300">AI Financial Advisor</span>
                          <span className="text-xs font-mono text-zinc-600">Groq llama3-70b</span>
                        </div>
                        <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${showAI ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {showAI && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                            <div className="px-5 pb-5 border-t border-white/[0.04] pt-4">
                              <div className="bg-blue-500/[0.05] border border-blue-500/15 rounded-xl p-4">
                                <p className="text-sm text-zinc-300 font-mono leading-relaxed">{result.aiAdvice}</p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <button onClick={() => { setResult(null); setData(null) }} className="btn-secondary w-full justify-center">
                      <RefreshCw className="w-4 h-4" /> Reset & upload new data
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {!data && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <TrendingDown className="w-10 h-10 text-zinc-700 mx-auto mb-3" />
            <p className="text-zinc-600 font-mono text-sm">Upload your CSV or use demo data to start analysis</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
