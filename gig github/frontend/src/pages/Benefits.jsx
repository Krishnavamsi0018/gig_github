import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Lock, Loader2, CheckCircle2, XCircle, AlertTriangle, Shield, FileText, ExternalLink } from 'lucide-react'

const GRADE_CONFIG = {
  FULLY_PROTECTED: { label: 'Fully Protected', color: '#10B981', score: 100 },
  PARTIALLY_PROTECTED: { label: 'Partially Protected', color: '#F59E0B', score: 50 },
  MINIMAL_COVERAGE: { label: 'Minimal Coverage', color: '#F97316', score: 25 },
  UNPROTECTED: { label: 'Unprotected', color: '#EF4444', score: 0 },
}

const LAW_LINKS = {
  'Code on Social Security 2020 - Ch. III': 'https://labour.gov.in/sites/default/files/SS_Code_Gazette.pdf',
  'Code on Social Security 2020 - Ch. IV': 'https://labour.gov.in/sites/default/files/SS_Code_Gazette.pdf',
}

const inputCls = "w-full bg-zinc-800 border border-white/[0.08] focus:border-violet-500/50 text-white px-4 py-3 text-sm font-mono rounded-lg outline-none transition-colors"

export default function Benefits() {
  const [form, setForm] = useState({ workingDays: '', monthsActive: '', avgMonthlyEarning: '', platforms: 1 })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const handleSubmit = async () => {
    if (!form.workingDays || !form.monthsActive || !form.avgMonthlyEarning) return toast.error('Fill all required fields')
    setLoading(true)
    try {
      const res = await axios.post('/api/benefits/calculate', {
        workingDays: Number(form.workingDays), monthsActive: Number(form.monthsActive),
        avgMonthlyEarning: Number(form.avgMonthlyEarning), platforms: form.platforms
      })
      setResult(res.data); toast.success('Eligibility calculated')
    } catch { toast.error('Calculation failed. Is backend running?') }
    finally { setLoading(false) }
  }

  const grade = result ? GRADE_CONFIG[result.grade] : null

  return (
    <div className="pt-20 min-h-screen px-5 pb-16">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-10 mt-8">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-7 h-7 rounded-md bg-violet-500 flex items-center justify-center">
              <Lock className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs font-mono text-zinc-500">India Code on Social Security 2020</span>
          </div>
          <h1 className="font-display font-800 text-4xl tracking-tight mb-1">
            <span className="text-white">Benefits </span><span className="text-violet-400">Checker</span>
          </h1>
          <p className="text-zinc-500 text-sm font-mono">Know exactly which government benefits you qualify for — right now.</p>
        </motion.div>

        {/* Policy notice */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          className="mb-6 p-4 rounded-xl border border-violet-500/15 bg-violet-500/[0.04] flex items-start gap-3">
          <FileText className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-mono text-violet-400 font-500 mb-0.5">Legal basis</p>
            <p className="text-xs font-mono text-zinc-500 leading-relaxed">
              Eligibility rules are based on India's <span className="text-violet-400">Code on Social Security 2020</span>, which mandates gig platforms to register workers on e-Shram and contribute to welfare funds. Activating fully in 2026.
            </p>
          </div>
        </motion.div>

        {/* Form */}
        {!result && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="bg-zinc-900 border border-white/[0.06] rounded-2xl p-8 mb-4">
            <h2 className="font-display font-700 text-lg tracking-tight text-white mb-6">Your work details</h2>

            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {[
                { key: 'workingDays', label: 'Avg working days / month *', placeholder: '22', hint: 'Min 15 days/month for EPF' },
                { key: 'monthsActive', label: 'Total months active *', placeholder: '8', hint: 'Min 6 months for EPF eligibility' },
                { key: 'avgMonthlyEarning', label: 'Avg monthly earning (₹) *', placeholder: '18000', hint: 'Must be ≤ ₹21,000 for ESI' },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-xs font-mono text-zinc-400 mb-2">{f.label}</label>
                  <input type="number" value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder} className={inputCls} />
                  <p className="text-xs font-mono text-zinc-600 mt-1">{f.hint}</p>
                </div>
              ))}
              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-2">Number of platforms</label>
                <select value={form.platforms} onChange={e => setForm(f => ({ ...f, platforms: Number(e.target.value) }))}
                  className={inputCls}>
                  {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} platform{n > 1 ? 's' : ''}</option>)}
                </select>
              </div>
            </div>

            {/* Quick fill */}
            <div className="mb-6">
              <p className="text-xs font-mono text-zinc-600 mb-2">Quick fill:</p>
              <div className="flex gap-2 flex-wrap">
                {[
                  { label: 'New worker (3mo)', values: { workingDays: '18', monthsActive: '3', avgMonthlyEarning: '15000', platforms: 1 } },
                  { label: 'Mid worker (8mo)', values: { workingDays: '22', monthsActive: '8', avgMonthlyEarning: '18000', platforms: 2 } },
                  { label: 'Veteran (5yr)', values: { workingDays: '25', monthsActive: '60', avgMonthlyEarning: '22000', platforms: 3 } },
                ].map((preset, i) => (
                  <button key={i} onClick={() => setForm(preset.values)}
                    className="px-3 py-1.5 border border-zinc-700 text-xs font-mono text-zinc-400 rounded-lg hover:border-violet-500/40 hover:text-violet-400 transition-all">
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleSubmit} disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-4 font-display font-700 text-sm tracking-tight rounded-xl transition-all bg-violet-500/10 border border-violet-500/30 text-violet-400 hover:bg-violet-500/15 disabled:opacity-50">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Calculating...</> : <><Shield className="w-4 h-4" />Check my eligibility</>}
            </button>
          </motion.div>
        )}

        {/* Results */}
        <AnimatePresence>
          {result && grade && (
            <motion.div key="results" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              {/* Grade card */}
              <div className="bg-zinc-900 border rounded-2xl p-6" style={{ borderColor: grade.color + '30' }}>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="font-display font-800 text-2xl tracking-tight" style={{ color: grade.color }}>{grade.label}</p>
                    <p className="text-xs font-mono text-zinc-500">Protection status</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display font-800 text-4xl tracking-tight" style={{ color: grade.color }}>{result.totalScore}</p>
                    <p className="text-xs font-mono text-zinc-500">/ 100</p>
                  </div>
                </div>
                <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${result.totalScore}%` }} transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full rounded-full" style={{ background: grade.color }} />
                </div>
              </div>

              {/* Benefits list */}
              <div className="space-y-3">
                {result.benefits.map((benefit, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
                    className="bg-zinc-900 border rounded-xl p-5 transition-all" style={{ borderColor: benefit.eligible ? '#10B98120' : 'rgba(255,255,255,0.04)' }}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3">
                        <div className={`w-5 h-5 flex-shrink-0 mt-0.5 rounded-full flex items-center justify-center ${benefit.eligible ? 'bg-emerald-500/15' : 'bg-zinc-800'}`}>
                          {benefit.eligible ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <XCircle className="w-3 h-3 text-zinc-600" />}
                        </div>
                        <div>
                          <p className={`font-mono font-500 text-sm ${benefit.eligible ? 'text-white' : 'text-zinc-600'}`}>{benefit.benefit}</p>
                          <p className="text-xs font-mono text-zinc-600 mt-0.5">{benefit.requirement || benefit.law}</p>
                        </div>
                      </div>
                      {(benefit.monthlyAmount > 0 || benefit.amount > 0) && (
                        <div className="text-right flex-shrink-0 ml-4">
                          <p className="text-xs font-mono text-zinc-500">{benefit.monthlyAmount ? 'Monthly' : 'Total'}</p>
                          <p className="font-mono font-500 text-emerald-400 text-sm">₹{(benefit.monthlyAmount || benefit.amount || 0).toLocaleString()}</p>
                        </div>
                      )}
                    </div>
                    <div className="h-1 bg-zinc-800 rounded-full overflow-hidden mb-2">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min(100, benefit.progress)}%` }} transition={{ duration: 0.8, delay: i * 0.06 }}
                        className="h-full rounded-full" style={{ background: benefit.eligible ? '#10B981' : '#3F3F46' }} />
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-mono text-zinc-600">{Math.round(benefit.progress)}% of requirement met</p>
                      <a href={LAW_LINKS[benefit.law] || '#'} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1 text-xs font-mono text-zinc-600 hover:text-violet-400 transition-colors">
                        {benefit.law?.split(' - ')[1]} <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Summary */}
              <div className="bg-zinc-900 border border-white/[0.06] rounded-xl p-5">
                <p className="text-xs font-mono text-zinc-500 mb-4">Financial summary</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Monthly EPF contribution', value: `₹${(result.benefits.find(b => b.benefit.includes('EPF'))?.monthlyAmount || 0).toLocaleString()}` },
                    { label: 'Monthly ESI contribution', value: `₹${(result.benefits.find(b => b.benefit.includes('ESI'))?.monthlyAmount || 0).toLocaleString()}` },
                    { label: 'Gratuity (if eligible)', value: `₹${(result.benefits.find(b => b.benefit.includes('Gratuity'))?.amount || 0).toLocaleString()}` },
                    { label: 'Benefits unlocked', value: `${result.benefits.filter(b => b.eligible).length} / ${result.benefits.length}` },
                  ].map((s, i) => (
                    <div key={i} className="bg-zinc-800 rounded-lg p-3 border border-white/[0.04]">
                      <p className="text-xs font-mono text-zinc-500 mb-1">{s.label}</p>
                      <p className="text-sm font-mono text-white font-500">{s.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button onClick={() => setResult(null)} className="btn-secondary w-full justify-center">Check again with different data</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
