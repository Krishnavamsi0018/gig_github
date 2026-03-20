import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Shield, X, Loader2, CheckCircle2, Copy, ExternalLink, Calendar, Layers, Hash, Wifi, ChevronRight } from 'lucide-react'

const PLATFORMS = ['Swiggy', 'Uber', 'Zomato', 'Ola', 'Dunzo', 'Blinkit', 'Zepto', 'Porter']
const STEP_LABELS = ['Worker Info', 'Platforms', 'Earnings', 'Generate']

const inputCls = "w-full bg-zinc-800 border border-white/[0.08] focus:border-amber-500/50 text-white px-4 py-3 text-sm font-mono rounded-lg outline-none transition-colors placeholder:text-zinc-600"

export default function GigPassport() {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [passport, setPassport] = useState(null)
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ workerName: '', phone: '', platforms: [], totalEarnings: '', workingDays: '', avgMonthlyEarning: '' })

  const togglePlatform = (p) => setForm(f => ({
    ...f, platforms: f.platforms.includes(p) ? f.platforms.filter(x => x !== p) : [...f.platforms, p]
  }))

  const next = () => {
    if (step === 1 && !form.workerName) return toast.error('Enter your name')
    if (step === 2 && form.platforms.length === 0) return toast.error('Select at least one platform')
    if (step === 3 && (!form.totalEarnings || !form.workingDays)) return toast.error('Fill all fields')
    if (step < 4) setStep(s => s + 1)
  }

  const generatePassport = async () => {
    setLoading(true)
    try {
      const res = await axios.post('/api/passport/generate', {
        workerName: form.workerName, phone: form.phone, platforms: form.platforms,
        totalEarnings: Number(form.totalEarnings), workingDays: Number(form.workingDays),
        avgMonthlyEarning: Number(form.avgMonthlyEarning)
      })
      setPassport(res.data.passport)
      toast.success('Passport generated on-chain!')
    } catch { toast.error('Generation failed. Check backend.') }
    finally { setLoading(false) }
  }

  const copyHash = () => { navigator.clipboard.writeText(passport.passportId); setCopied(true); setTimeout(() => setCopied(false), 2000) }

  return (
    <div className="pt-20 min-h-screen px-5 pb-16">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-10 mt-8">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-7 h-7 rounded-md bg-amber-500 flex items-center justify-center">
              <Shield className="w-4 h-4 text-zinc-950" />
            </div>
            <span className="text-xs font-mono text-zinc-500">Gig Passport System v1.0</span>
          </div>
          <h1 className="font-display font-800 text-4xl tracking-tight text-white mb-1">
            Create your<br /><span className="text-amber-400">Gig Passport</span>
          </h1>
          <p className="text-zinc-500 text-sm font-mono">On-chain identity for cross-platform earnings verification.</p>
        </motion.div>

        {/* Step indicator */}
        {!passport && (
          <div className="flex items-center mb-8 gap-0">
            {STEP_LABELS.map((label, i) => (
              <div key={i} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={`w-7 h-7 flex items-center justify-center text-xs font-mono rounded-full border transition-all ${
                    step > i + 1 ? 'bg-amber-500 border-amber-500 text-zinc-950'
                    : step === i + 1 ? 'border-amber-500 text-amber-400'
                    : 'border-zinc-700 text-zinc-600'
                  }`}>
                    {step > i + 1 ? <CheckCircle2 className="w-3.5 h-3.5" /> : i + 1}
                  </div>
                  <span className={`text-xs font-mono mt-1 hidden sm:block ${step === i + 1 ? 'text-amber-400' : 'text-zinc-600'}`}>{label}</span>
                </div>
                {i < STEP_LABELS.length - 1 && (
                  <div className={`flex-1 h-px mx-2 mb-4 transition-all ${step > i + 1 ? 'bg-amber-500' : 'bg-zinc-800'}`} />
                )}
              </div>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* Step 1 */}
          {!passport && step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              className="bg-zinc-900 border border-white/[0.06] rounded-2xl p-8">
              <h2 className="font-display font-700 text-lg tracking-tight text-white mb-6">Worker identity</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-2">Full name *</label>
                  <input type="text" value={form.workerName} onChange={e => setForm(f => ({ ...f, workerName: e.target.value }))} placeholder="Ravi Kumar" className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-2">Phone number</label>
                  <input type="text" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+91 98765 43210" className={inputCls} />
                </div>
              </div>
              <button onClick={next} className="btn-primary w-full justify-center mt-8">Next <ChevronRight className="w-4 h-4" /></button>
            </motion.div>
          )}

          {/* Step 2 */}
          {!passport && step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              className="bg-zinc-900 border border-white/[0.06] rounded-2xl p-8">
              <h2 className="font-display font-700 text-lg tracking-tight text-white mb-1">Select platforms</h2>
              <p className="text-xs font-mono text-zinc-500 mb-6">Which apps do you work on?</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
                {PLATFORMS.map(p => (
                  <button key={p} onClick={() => togglePlatform(p)}
                    className={`py-2.5 px-3 text-xs font-mono rounded-lg border transition-all ${
                      form.platforms.includes(p) ? 'border-amber-500/50 bg-amber-500/10 text-amber-400' : 'border-zinc-700 text-zinc-500 hover:border-zinc-600 hover:text-zinc-300'
                    }`}>
                    {form.platforms.includes(p) && '✓ '}{p}
                  </button>
                ))}
              </div>
              {form.platforms.length > 0 && (
                <div className="mb-6 flex flex-wrap gap-2">
                  {form.platforms.map(p => (
                    <span key={p} className="flex items-center gap-1 px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono rounded-full">
                      {p} <X className="w-3 h-3 cursor-pointer hover:text-white" onClick={() => togglePlatform(p)} />
                    </span>
                  ))}
                </div>
              )}
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="btn-secondary flex-1 justify-center">Back</button>
                <button onClick={next} className="btn-primary flex-1 justify-center">Next <ChevronRight className="w-4 h-4" /></button>
              </div>
            </motion.div>
          )}

          {/* Step 3 */}
          {!passport && step === 3 && (
            <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              className="bg-zinc-900 border border-white/[0.06] rounded-2xl p-8">
              <h2 className="font-display font-700 text-lg tracking-tight text-white mb-6">Earnings data</h2>
              <div className="space-y-4">
                {[
                  { key: 'totalEarnings', label: 'Total earnings (₹) *', placeholder: '28450' },
                  { key: 'workingDays', label: 'Working days *', placeholder: '24' },
                  { key: 'avgMonthlyEarning', label: 'Avg monthly earning (₹)', placeholder: '18000' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block text-xs font-mono text-zinc-400 mb-2">{f.label}</label>
                    <input type="number" value={form[f.key]} onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))} placeholder={f.placeholder} className={inputCls} />
                  </div>
                ))}
              </div>
              <div className="flex gap-3 mt-8">
                <button onClick={() => setStep(2)} className="btn-secondary flex-1 justify-center">Back</button>
                <button onClick={next} className="btn-primary flex-1 justify-center">Next <ChevronRight className="w-4 h-4" /></button>
              </div>
            </motion.div>
          )}

          {/* Step 4 */}
          {!passport && step === 4 && (
            <motion.div key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              className="bg-zinc-900 border border-white/[0.06] rounded-2xl p-8">
              <h2 className="font-display font-700 text-lg tracking-tight text-white mb-6">Confirm & mint</h2>
              <div className="space-y-0 mb-8">
                {[
                  ['Worker', form.workerName], ['Phone', form.phone || 'Not provided'],
                  ['Platforms', form.platforms.join(', ')],
                  ['Total earnings', `₹${Number(form.totalEarnings).toLocaleString()}`],
                  ['Working days', form.workingDays],
                  ['Avg monthly', form.avgMonthlyEarning ? `₹${Number(form.avgMonthlyEarning).toLocaleString()}` : 'N/A'],
                ].map(([l, v]) => (
                  <div key={l} className="flex justify-between items-center py-3 border-b border-white/[0.04] last:border-0">
                    <span className="text-xs font-mono text-zinc-500">{l}</span>
                    <span className="text-xs font-mono text-white">{v}</span>
                  </div>
                ))}
              </div>
              <div className="bg-amber-500/[0.06] border border-amber-500/15 rounded-xl p-4 mb-6 text-xs font-mono text-zinc-500 leading-relaxed">
                <span className="text-amber-400">Note: </span>
                This will generate a SHA-256 hashed passport ID and simulate a Polygon Mumbai transaction. Your data is hashed — not stored raw.
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(3)} className="btn-secondary flex-1 justify-center">Back</button>
                <button onClick={generatePassport} disabled={loading} className="btn-primary flex-1 justify-center disabled:opacity-50">
                  {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Minting...</> : <><Shield className="w-4 h-4" /> Mint Passport</>}
                </button>
              </div>
            </motion.div>
          )}

          {/* Passport Card */}
          {passport && (
            <motion.div key="passport" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
              <div className="flex items-center gap-3 mb-5 p-4 bg-emerald-500/[0.06] border border-emerald-500/20 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div>
                  <p className="text-emerald-400 text-sm font-mono font-500">Passport minted successfully</p>
                  <p className="text-zinc-500 text-xs font-mono">Transaction confirmed on Polygon Mumbai</p>
                </div>
              </div>

              <div className="bg-zinc-900 border border-amber-500/20 rounded-2xl overflow-hidden">
                <div className="flex items-center justify-between px-6 py-3 border-b border-white/[0.06] bg-amber-500/[0.04]">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-amber-400" />
                    <span className="font-display font-700 text-xs text-amber-400 tracking-tight">GigSecure Chain</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Wifi className="w-3 h-3 text-zinc-500" />
                    <span className="text-xs font-mono text-zinc-500">Polygon Mumbai</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <p className="text-xs font-mono text-zinc-500 mb-1">Gig worker</p>
                      <h2 className="font-display font-800 text-2xl text-white tracking-tight">{passport.workerName}</h2>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs font-mono text-amber-400">#{passport.shortId}</span>
                        <span className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse" />
                        <span className="text-xs font-mono text-zinc-600">Verified</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-amber-400" />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 mb-5">
                    {[
                      { icon: Layers, label: 'Platforms', value: passport.platforms.length },
                      { icon: Calendar, label: 'Days worked', value: passport.workingDays },
                      { icon: Wifi, label: 'Network', value: 'Mumbai' }
                    ].map((item, i) => (
                      <div key={i} className="bg-zinc-800 border border-white/[0.06] rounded-lg p-3">
                        <item.icon className="w-3.5 h-3.5 text-amber-500 mb-2" />
                        <p className="text-white font-mono font-500 text-sm">{item.value}</p>
                        <p className="text-zinc-600 font-mono text-xs mt-0.5">{item.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mb-5">
                    <p className="text-xs font-mono text-zinc-500 mb-2">Active platforms</p>
                    <div className="flex flex-wrap gap-2">
                      {passport.platforms.map(p => (
                        <span key={p} className="px-2.5 py-1 border border-amber-500/20 bg-amber-500/[0.06] text-amber-400 text-xs font-mono rounded-full">{p}</span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-zinc-800 border border-white/[0.06] rounded-xl p-4 mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Hash className="w-3 h-3 text-zinc-500" />
                        <span className="text-xs font-mono text-zinc-500">Passport hash (SHA-256)</span>
                      </div>
                      <button onClick={copyHash} className="flex items-center gap-1 text-xs font-mono text-amber-400 hover:text-amber-300 transition-colors">
                        <Copy className="w-3 h-3" />{copied ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                    <p className="text-xs font-mono text-zinc-400 break-all leading-relaxed">{passport.passportId}</p>
                  </div>

                  <div className="bg-zinc-800 border border-white/[0.06] rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono text-zinc-500">Blockchain transaction</span>
                      <a href={`https://mumbai.polygonscan.com/tx/${passport.txHash}`} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1 text-xs font-mono text-blue-400 hover:text-blue-300 transition-colors">
                        View on Polygonscan <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <p className="text-xs font-mono text-zinc-500 break-all">{passport.txHash}</p>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.04]">
                      <span className="text-xs font-mono text-zinc-600">Block</span>
                      <span className="text-xs font-mono text-zinc-400">#{passport.blockNumber?.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-3 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-600">
                    Issued: {new Date(passport.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-xs font-mono text-emerald-400">Active</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-4">
                <button onClick={() => { setPassport(null); setStep(1); setForm({ workerName:'', phone:'', platforms:[], totalEarnings:'', workingDays:'', avgMonthlyEarning:'' }) }}
                  className="btn-secondary flex-1 justify-center">New passport</button>
                <button onClick={() => window.print()} className="btn-primary flex-1 justify-center">Save / Print</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
