import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import GigPassport from './pages/GigPassport'
import SlumpShield from './pages/SlumpShield'
import Benefits from './pages/Benefits'
import NFTBadges from './pages/NFTBadges'
import ZKProof from './pages/ZKProof'
import { WalletProvider } from './context/WalletContext'

function CustomCursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    const onMove = (e) => {
      const x = e.clientX, y = e.clientY
      if (dot.current) { dot.current.style.left = x + 'px'; dot.current.style.top = y + 'px' }
      if (ring.current) { ring.current.style.left = x + 'px'; ring.current.style.top = y + 'px' }
    }
    const onDown = () => {
      if (dot.current) { dot.current.style.transform = 'translate(-50%,-50%) scale(0.7)' }
      if (ring.current) { ring.current.style.width = '22px'; ring.current.style.height = '22px'; ring.current.style.borderColor = 'rgba(245,158,11,0.8)' }
    }
    const onUp = () => {
      if (dot.current) { dot.current.style.transform = 'translate(-50%,-50%) scale(1)' }
      if (ring.current) { ring.current.style.width = '32px'; ring.current.style.height = '32px'; ring.current.style.borderColor = 'rgba(245,158,11,0.45)' }
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mousedown', onDown); window.removeEventListener('mouseup', onUp) }
  }, [])

  return (
    <>
      <div id="cursor-dot" ref={dot} />
      <div id="cursor-ring" ref={ring} />
    </>
  )
}

export default function App() {
  return (
    <WalletProvider>
      <div className="grain min-h-screen bg-[#08080A]">
        <CustomCursor />
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/passport" element={<GigPassport />} />
          <Route path="/slump-shield" element={<SlumpShield />} />
          <Route path="/benefits" element={<Benefits />} />
          <Route path="/nft-badges" element={<NFTBadges />} />
          <Route path="/zk-proof" element={<ZKProof />} />
        </Routes>
      </div>
    </WalletProvider>
  )
}
