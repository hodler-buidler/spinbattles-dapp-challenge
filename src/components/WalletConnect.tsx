'use client'

import { useEffect, useState } from 'react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useWallet } from '@/lib/hooks/useWallet'

export function WalletConnect() {
  const { address, isConnected } = useWallet()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="border border-gray-800 rounded-lg p-4 bg-gray-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Wallet</p>
          {mounted && isConnected && address ? (
            <p className="text-sm font-mono text-gray-200 break-all">
              {address}
            </p>
          ) : (
            <p className="text-sm text-gray-500">Not connected</p>
          )}
        </div>
        {mounted ? (
          <ConnectButton
            showBalance={false}
            accountStatus="address"
            chainStatus="none"
          />
        ) : (
          <button
            disabled
            className="rounded-lg bg-gray-800 px-4 py-2 text-sm font-medium text-gray-500"
          >
            Connect Wallet
          </button>
        )}
      </div>
    </div>
  )
}
