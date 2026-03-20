import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWallet } from '../context/WalletContext'
import toast from 'react-hot-toast'
import { Award, Shield, Zap, Star, Lock, CheckCircle2, Wallet, ExternalLink, Clock, Layers } from 'lucide-react'

const BADGES = [
  { id: 'bronze_worker', name: 'Bronze Worker', emoji: '🥉', desc: 'Completed 30+ working days on gig platforms', color: '#CD7F32', unlocked: true, tokenId: '001', mintedAt: '2026-03-18', txHash: '0x4a8f2e1b9c3d6a7f0e5b2c8d4f1a3e6b9c2d5f8' },
  { id: 'slump_survivor', name: 'Slump Survivor', emoji: '⚡', desc: 'Survived an income slump and claimed micro-insurance', color: '#60A5FA', unlocked: true, tokenId: '002', mintedAt: '2026-03-19', txHash: '0x7b1e4a8c2f5d9e3b6a0c4f7d1e5b8a2c6f0d4e8' },
  { id: 'epf_eligible', name: 'EPF Pioneer', emoji: '🛡️', desc: 'Reached EPF eligibility under Code on Social Security 2020', color: '#34D399', unlocked: true, tokenId: '003', mintedAt: '2026-03-20', txHash: '0x2c9f5e1a4b7d0f3c6e9a2d5b8f1c4e7a0d3b6f9' },
  { id: 'silver_worker', name: 'Silver Worker', emoji: '🥈', desc: 'Completed 90+ working days across multiple platforms', color: '#A1A1AA', unlocked: false, progress: 65, daysLeft: 31 },
  { id: 'esi_eligible', name: 'ESI Guardian', emoji: '🏥', desc: 'Qualified for Employee State Insurance benefits', color: '#A78BFA', unlocked: false, progress: 80, daysLeft: 12 },
  { id: 'gold_worker', name: 'Gold Worker', emoji: '🥇', desc: 'Elite gig worker — 180+ days, all benefits unlocked', color: '#FBBF24', unlocked: false, progress: 20, daysLeft: 90 },
]

function BadgeCard({ badge, onMint }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      className="cursor-pointer" onClick={() => badge.unlocked && setFlipped(!flipped)}>
      <div style={{ perspective: '1000px' }}>
        <motion.div animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: 0.45 }}
          style={{ transformStyle: 'preserve-3d', position: 'relative' }}>

          {/* Front */}
          <div className="bg-zinc-900 border rounded-2xl p-6 transition-all"
            style={{ borderColor: badge.unlocked ? badge.color + '25' : 'rgba(255,255,255,0.04)', backfaceVisibility: 'hidden' }}>
            <div className="relative mb-5">
              <div className="w-16 h-16 mx-auto flex items-center justify-center text-4xl rounded-xl"
                style={{ background: badge.unlocked ? badge.color + '12' : '#18181B', border: `1.5px solid ${badge.unlocked ? badge.color + '30' : '#27272A'}` }}>
                {badge.unlocked
                  ? <motion.span animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 2.5, repeat: Infinity }}>{badge.emoji}</motion.span>
                  : <Lock className="w-6 h-6 text-zinc-700" />}
              </div>
              {badge.unlocked && (
                <div className="absolute -top-1 right-1/2 translate-x-8 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-white" />
                </div>
              )}
            </div>

            <p className="font-display font-700 text-sm text-center mb-1 tracking-tight" style={{ color: badge.unlocked ? badge.color : '#52525B' }}>
              {badge.name}
            </p>
            <p className="text-xs font-mono text-zinc-600 text-center mb-4 leading-relaxed">{badge.desc}</p>

            {badge.unlocked ? (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-zinc-600">Token ID</span>
                  <span style={{ color: badge.color }}>#{badge.tokenId}</span>
                </div>
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-zinc-600">Minted</span>
                  <span className="text-zinc-400">{badge.mintedAt}</span>
                </div>
                <div className="mt-3 pt-3 border-t border-white/[0.04] text-center">
                  <p className="text-xs font-mono text-zinc-600">Soulbound · non-transferable</p>
                  <p className="text-xs font-mono mt-1" style={{ color: badge.color + '70' }}>Click to view on-chain details →</p>
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-3">
                  <div className="flex justify-between text-xs font-mono text-zinc-600 mb-1.5">
                    <span>Progress</span><span>{badge.progress}%</span>
                  </div>
                  <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-zinc-600 transition-all" style={{ width: `${badge.progress}%` }} />
                  </div>
                </div>
                <div className="flex items-center justify-center gap-1 text-xs font-mono text-zinc-600">
                  <Clock className="w-3 h-3" />~{badge.daysLeft} days to unlock
                </div>
              </div>
            )}
          </div>

          {/* Back */}
          {badge.unlocked && (
            <div className="bg-zinc-900 border rounded-2xl p-6 absolute inset-0"
              style={{ borderColor: badge.color + '25', backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
              <p className="font-display font-700 text-xs tracking-tight mb-4" style={{ color: badge.color }}>On-chain details</p>
              <div className="space-y-3 mb-4">
                {[
                  ['Contract', 'GigNFT.sol (ERC-721)'], ['Network', 'Polygon Mumbai'],
                  ['TX Hash', badge.txHash?.slice(0,28) + '...'], ['Soulbound', 'Yes — non-transferable'],
                ].map(([l, v]) => (
                  <div key={l}>
                    <p className="text-xs font-mono text-zinc-600 mb-0.5">{l}</p>
                    <p className={`text-xs font-mono ${l === 'Soulbound' ? 'text-emerald-400' : 'text-zinc-400'} break-all`}>{v}</p>
                  </div>
                ))}
              </div>
              <a href={`https://mumbai.polygonscan.com/tx/${badge.txHash}`} target="_blank" rel="noreferrer"
                onClick={e => e.stopPropagation()}
                className="flex items-center justify-center gap-2 w-full py-2.5 border rounded-lg text-xs font-mono transition-all hover:opacity-80"
                style={{ borderColor: badge.color + '30', color: badge.color }}>
                View on Polygonscan <ExternalLink className="w-3 h-3" />
              </a>
              <p className="text-xs font-mono text-zinc-700 text-center mt-3">Click to flip back</p>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function NFTBadges() {
  const { account, connectWallet } = useWallet()
  const unlocked = BADGES.filter(b => b.unlocked)
  const locked = BADGES.filter(b => !b.unlocked)

  const handleMint = (badge) => {
    if (!account) { toast.error('Connect wallet first'); connectWallet(); return }
    toast.success(`${badge.name} minted!`)
  }

  return (
    <div className="pt-20 min-h-screen px-5 pb-16">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-10 mt-8">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-7 h-7 rounded-md bg-amber-500 flex items-center justify-center">
              <Award className="w-4 h-4 text-zinc-950" />
            </div>
            <span className="text-xs font-mono text-zinc-500">Soulbound ERC-721 Achievement System</span>
          </div>
          <h1 className="font-display font-800 text-4xl tracking-tight mb-1">
            <span className="text-white">NFT </span><span className="text-amber-400">Badges</span>
          </h1>
          <p className="text-zinc-500 text-sm font-mono">Non-transferable achievement tokens. Earned, never bought. Proof of your gig work legacy.</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: 'Badges earned', value: `${unlocked.length}`, icon: Award, color: '#FBBF24' },
            { label: 'Locked', value: `${locked.length}`, icon: Lock, color: '#52525B' },
            { label: 'Network', value: 'Mumbai', icon: Layers, color: '#60A5FA' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="bg-zinc-900 border border-white/[0.06] rounded-xl p-4">
              <s.icon className="w-3.5 h-3.5 mb-3" style={{ color: s.color }} />
              <p className="font-display font-800 text-xl text-white tracking-tight">{s.value}</p>
              <p className="text-xs font-mono text-zinc-500">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Wallet warning */}
        {!account && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="mb-6 p-4 rounded-xl border border-amber-500/15 bg-amber-500/[0.04] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Wallet className="w-4 h-4 text-amber-400" />
              <p className="text-xs font-mono text-amber-400">Connect wallet to mint badges on Polygon Mumbai</p>
            </div>
            <button onClick={connectWallet} className="text-xs font-mono text-amber-400 border border-amber-400/20 px-3 py-1.5 rounded-lg hover:bg-amber-400/10 transition-all">
              Connect
            </button>
          </motion.div>
        )}

        {/* Unlocked */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-4 h-4 text-amber-400" />
            <p className="text-xs font-mono text-zinc-400">Earned badges ({unlocked.length})</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {unlocked.map(badge => <BadgeCard key={badge.id} badge={badge} onMint={handleMint} />)}
          </div>
        </div>

        {/* Locked */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Lock className="w-4 h-4 text-zinc-600" />
            <p className="text-xs font-mono text-zinc-600">Locked badges ({locked.length})</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {locked.map(badge => <BadgeCard key={badge.id} badge={badge} onMint={handleMint} />)}
          </div>
        </div>

        {/* Soulbound info */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="mt-8 p-5 border border-white/[0.06] rounded-2xl bg-zinc-900">
          <div className="flex items-start gap-3">
            <Shield className="w-4 h-4 text-zinc-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-mono text-zinc-400 font-500 mb-1">What is a soulbound NFT?</p>
              <p className="text-xs font-mono text-zinc-600 leading-relaxed">
                GigSecure badges are <span className="text-emerald-400">soulbound</span> — minted to your wallet permanently and cannot be sold or transferred. They are proof of your real gig work history, not speculation. The <span className="text-emerald-400">transferFrom()</span> function in GigNFT.sol is overridden to revert all transfer attempts.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
