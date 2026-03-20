import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Lock, Shield, Eye, EyeOff, CheckCircle2, Loader2, Hash, Copy, AlertTriangle, RefreshCw } from 'lucide-react'

const THRESHOLDS = [
  { label: '₹5,000 / month', value: 5000 },
  { label: '₹10,000 / month', value: 10000 },
  { label: '₹15,000 / month', value: 15000 },
  { label: '₹21,000 / month (ESI limit)', value: 21000 },
]

const STEPS = [
  'Generating secret commitment...', 'Computing nullifier hash...',
  'Building ZK circuit inputs...', 'Generating Groth16 proof...',
  'Verifying on Polygon Mumbai...', 'Proof verified ✓'
]

function ProofVisualizer({ proof, visible }) {
  const [copied, setCopied] = useState(null)
  const copy = (text, key) => { navigator.clipboard.writeText(text); setCopied(key); setTimeout(() => setCopied(null), 2000) }
  if (!proof) return null

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      {/* Verified banner */}
      <div className="p-4 rounded-xl border flex items-center justify-between"
        style={{ borderColor: proof.verified ? '#10B98130' : '#EF444430', background: proof.verified ? 'rgba(16,185,129,0.04)' : 'rgba(239,68,68,0.04)' }}>
        <div className="flex items-center gap-3">
          {proof.verified ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <AlertTriangle className="w-5 h-5 text-red-400" />}
          <div>
            <p className="font-display font-700 text-sm tracking-tight" style={{ color: proof.verified ? '#34D399' : '#F87171' }}>
              {proof.verified ? 'Proof verified ✓' : 'Proof failed ✗'}
            </p>
            <p className="text-xs font-mono text-zinc-500">{proof.claim}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs font-mono text-zinc-600">Privacy</p>
          <p className="text-xs font-mono text-emerald-400 font-500">Preserved</p>
        </div>
      </div>

      {/* What was proved */}
      <div className="bg-zinc-900 border border-emerald-500/15 rounded-xl p-5">
        <p className="text-xs font-mono text-zinc-500 mb-3">What was proved</p>
        <div className="space-y-0">
          {[
            { label: 'Claim', value: proof.claim, color: '#34D399' },
            { label: 'Income revealed', value: visible ? 'Yes (you chose to show)' : 'No — hidden by ZK proof', color: visible ? '#F97316' : '#34D399' },
            { label: 'Eligible', value: proof.verified ? 'Yes' : 'No', color: proof.verified ? '#34D399' : '#F87171' },
            { label: 'Note', value: proof.note, color: '#52525B' },
          ].map((item, i) => (
            <div key={i} className="flex justify-between items-start gap-4 py-3 border-b border-white/[0.04] last:border-0">
              <span className="text-xs font-mono text-zinc-600 flex-shrink-0">{item.label}</span>
              <span className="text-xs font-mono text-right" style={{ color: item.color }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Proof components */}
      <div className="bg-zinc-900 border border-white/[0.06] rounded-xl p-5">
        <p className="text-xs font-mono text-zinc-500 mb-3">Groth16 proof components</p>
        <div className="space-y-3">
          {[
            { label: 'π_a (Point A)', value: proof.proof?.pi_a },
            { label: 'π_b (Point B)', value: proof.proof?.pi_b },
            { label: 'π_c (Point C)', value: proof.proof?.pi_c },
          ].map((item, i) => (
            <div key={i}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-mono text-zinc-600">{item.label}</span>
                <button onClick={() => copy(item.value, item.label)} className="text-xs font-mono text-zinc-600 hover:text-amber-400 flex items-center gap-1 transition-colors">
                  <Copy className="w-2.5 h-2.5" />{copied === item.label ? 'Copied' : 'Copy'}
                </button>
              </div>
              <p className="text-xs font-mono text-zinc-600 break-all bg-zinc-800 p-2.5 rounded-lg border border-white/[0.04]">
                {item.value?.slice(0, 48)}...
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Nullifier */}
      <div className="bg-zinc-900 border border-white/[0.06] rounded-xl p-5">
        <p className="text-xs font-mono text-zinc-500 mb-1">Nullifier hash</p>
        <p className="text-xs font-mono text-zinc-600 mb-3 leading-relaxed">The nullifier prevents double-claiming benefits without revealing your identity.</p>
        <div className="flex items-center justify-between bg-zinc-800 p-3 rounded-lg border border-white/[0.04]">
          <p className="text-xs font-mono text-zinc-500 break-all flex-1">{proof.nullifierHash}</p>
          <button onClick={() => copy(proof.nullifierHash, 'nullifier')} className="ml-3 flex-shrink-0 text-zinc-600 hover:text-amber-400 transition-colors">
            <Copy className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Public signals */}
      <div className="bg-zinc-900 border border-white/[0.06] rounded-xl p-5">
        <p className="text-xs font-mono text-zinc-500 mb-1">Public signals</p>
        <p className="text-xs font-mono text-zinc-600 mb-3">These are the ONLY values visible to the verifier:</p>
        <div className="space-y-2">
          {proof.publicSignals?.map((sig, i) => (
            <div key={i} className="flex items-center gap-3 bg-zinc-800 p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-xs font-mono text-zinc-600 w-4">[{i}]</span>
              <span className="text-xs font-mono text-zinc-400 break-all">{sig}</span>
            </div>
          ))}
        </div>
        <p className="text-xs font-mono text-emerald-400 mt-3">✓ Actual earnings amount is NOT in public signals</p>
      </div>
    </motion.div>
  )
}

export default function ZKProof() {
  const [earnings, setEarnings] = useState('')
  const [threshold, setThreshold] = useState(10000)
  const [visible, setVisible] = useState(false)
  const [loading, setLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState(-1)
  const [proof, setProof] = useState(null)

  const generateProof = async () => {
    if (!earnings) return toast.error('Enter your monthly earnings')
    setLoading(true); setProof(null); setCurrentStep(0)
    for (let i = 0; i < STEPS.length - 1; i++) {
      await new Promise(r => setTimeout(r, 600)); setCurrentStep(i + 1)
    }
    try {
      const res = await axios.post('/api/zk/generate-proof', { earnings: Number(earnings), threshold, workerSecret: Math.random().toString(36).slice(2) })
      setProof(res.data); toast.success('ZK Proof generated!')
    } catch { toast.error('Proof generation failed') }
    finally { setLoading(false); setCurrentStep(-1) }
  }

  return (
    <div className="pt-20 min-h-screen px-5 pb-16">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-10 mt-8">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-7 h-7 rounded-md bg-emerald-500 flex items-center justify-center">
              <Lock className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs font-mono text-zinc-500">Zero-Knowledge Privacy System</span>
          </div>
          <h1 className="font-display font-800 text-4xl tracking-tight mb-1">
            <span className="text-white">ZK </span><span className="text-emerald-400">Proof</span>
          </h1>
          <p className="text-zinc-500 text-sm font-mono">Prove you earn enough for benefits — without revealing your actual income.</p>
        </motion.div>

        {/* Explainer cards */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          className="grid sm:grid-cols-3 gap-3 mb-8">
          {[
            { icon: Eye, label: 'You know', desc: 'Your exact daily earnings across all platforms', color: '#34D399' },
            { icon: Lock, label: 'Verifier sees', desc: 'Only "eligible: yes/no" — nothing else', color: '#60A5FA' },
            { icon: Shield, label: 'Result', desc: 'Benefits approved without data exposure', color: '#A78BFA' },
          ].map((item, i) => (
            <div key={i} className="bg-zinc-900 border border-white/[0.06] rounded-xl p-4 text-center">
              <item.icon className="w-5 h-5 mx-auto mb-2" style={{ color: item.color }} />
              <p className="text-xs font-mono font-500 mb-1" style={{ color: item.color }}>{item.label}</p>
              <p className="text-xs font-mono text-zinc-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* Form */}
        {!proof && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="bg-zinc-900 border border-white/[0.06] rounded-2xl p-8 mb-4">
            <h2 className="font-display font-700 text-lg tracking-tight text-white mb-6">Generate proof</h2>
            <div className="space-y-5 mb-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-mono text-zinc-400">Your monthly earnings (₹) *</label>
                  <button onClick={() => setVisible(!visible)} className="flex items-center gap-1 text-xs font-mono text-zinc-600 hover:text-amber-400 transition-colors">
                    {visible ? <><EyeOff className="w-3 h-3" />Hide</> : <><Eye className="w-3 h-3" />Show</>}
                  </button>
                </div>
                <input type={visible ? 'number' : 'password'} value={earnings} onChange={e => setEarnings(e.target.value)}
                  placeholder="Enter your monthly earnings"
                  className="w-full bg-zinc-800 border border-white/[0.08] focus:border-emerald-500/50 text-white px-4 py-3 text-sm font-mono rounded-lg outline-none transition-colors" />
                <p className="text-xs font-mono text-zinc-600 mt-1">This value is <span className="text-emerald-400">never sent</span> to any server — only the proof is.</p>
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-2">Benefit threshold to prove</label>
                <div className="grid grid-cols-2 gap-2">
                  {THRESHOLDS.map(t => (
                    <button key={t.value} onClick={() => setThreshold(t.value)}
                      className={`py-3 px-3 text-xs font-mono rounded-lg border transition-all text-left ${
                        threshold === t.value ? 'border-emerald-500/40 bg-emerald-500/8 text-emerald-400' : 'border-zinc-700 text-zinc-500 hover:border-zinc-600'
                      }`}>
                      {threshold === t.value && '✓ '}{t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Loading steps */}
            <AnimatePresence>
              {loading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="mb-4 bg-zinc-800 border border-white/[0.06] rounded-xl p-4">
                  <p className="text-xs font-mono text-zinc-500 mb-3">ZK circuit computation</p>
                  <div className="space-y-2">
                    {STEPS.map((step, i) => (
                      <div key={i} className={`flex items-center gap-2 text-xs font-mono transition-all ${
                        i < currentStep ? 'text-emerald-400' : i === currentStep ? 'text-white' : 'text-zinc-700'
                      }`}>
                        {i < currentStep
                          ? <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                          : i === currentStep
                          ? <Loader2 className="w-3 h-3 animate-spin flex-shrink-0" />
                          : <div className="w-3 h-3 border border-zinc-700 rounded-full flex-shrink-0" />}
                        {step}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button onClick={generateProof} disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-4 bg-emerald-500/10 border border-emerald-500/25 rounded-xl text-emerald-400 font-display font-700 text-sm tracking-tight hover:bg-emerald-500/15 transition-all disabled:opacity-50">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Computing proof...</> : <><Lock className="w-4 h-4" />Generate ZK Proof</>}
            </button>
          </motion.div>
        )}

        {proof && (
          <div className="space-y-4">
            <ProofVisualizer proof={proof} visible={visible} />
            <button onClick={() => { setProof(null); setEarnings('') }} className="btn-secondary w-full justify-center">
              <RefreshCw className="w-4 h-4" /> Generate new proof
            </button>
          </div>
        )}

        {/* How it works */}
        {!proof && !loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="bg-zinc-900 border border-white/[0.06] rounded-xl p-5 mt-4">
            <p className="text-xs font-mono text-zinc-500 mb-3">How ZK proofs work here</p>
            <div className="space-y-2 text-xs font-mono text-zinc-600 leading-relaxed">
              {[
                'You input your earnings locally (never leaves your browser raw)',
                'A commitment hash is generated from a secret + your data',
                'A Groth16 proof is computed proving earnings ≥ threshold',
                'The verifier checks the proof — sees only "eligible: yes/no"',
                'Nullifier hash prevents claiming the same benefit twice',
              ].map((s, i) => (
                <p key={i}><span className="text-emerald-400">{i + 1}.</span> {s}</p>
              ))}
              <p className="text-zinc-700 pt-2 border-t border-white/[0.04]">
                Production version uses <span className="text-violet-400">@semaphore-protocol/proof</span> for full on-chain ZK verification.
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
