import { createContext, useContext, useState, useCallback } from 'react'
import { ethers } from 'ethers'
import toast from 'react-hot-toast'

const WalletContext = createContext(null)

export function WalletProvider({ children }) {
  const [account, setAccount] = useState(null)
  const [provider, setProvider] = useState(null)
  const [signer, setSigner] = useState(null)
  const [chainId, setChainId] = useState(null)
  const [isConnecting, setIsConnecting] = useState(false)

  const connectWallet = useCallback(async () => {
    if (!window.ethereum) {
      toast.error('MetaMask not found. Please install it.')
      return
    }
    setIsConnecting(true)
    try {
      const _provider = new ethers.BrowserProvider(window.ethereum)
      const accounts = await _provider.send('eth_requestAccounts', [])
      const _signer = await _provider.getSigner()
      const network = await _provider.getNetwork()
      setProvider(_provider)
      setSigner(_signer)
      setAccount(accounts[0])
      setChainId(network.chainId.toString())
      toast.success(`Connected: ${accounts[0].slice(0,6)}...${accounts[0].slice(-4)}`)
    } catch (err) {
      toast.error('Wallet connection failed')
    } finally {
      setIsConnecting(false)
    }
  }, [])

  const disconnectWallet = useCallback(() => {
    setAccount(null); setProvider(null); setSigner(null); setChainId(null)
    toast('Wallet disconnected')
  }, [])

  return (
    <WalletContext.Provider value={{ account, provider, signer, chainId, isConnecting, connectWallet, disconnectWallet }}>
      {children}
    </WalletContext.Provider>
  )
}

export const useWallet = () => useContext(WalletContext)
