"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function Header() {
  return (
    <header className="w-full py-4 px-4 sm:px-6 lg:px-8" id="header">
      <div className="max-w-7xl mx-auto">
        <nav className="glass-panel px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-pink to-purple-600 flex items-center justify-center shadow-neon">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                    fill="white"
                  />
                </svg>
              </div>
              {/* Subtle glow behind logo */}
              <div className="absolute inset-0 w-10 h-10 rounded-xl bg-neon-pink opacity-20 blur-lg" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="gradient-text">Monad Pulse</span>
            </span>
          </div>

          {/* Connect Button */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-xs text-white/40 font-medium mr-2">
              Monad Testnet
            </div>
            <ConnectButton
              label="Connect Wallet"
              chainStatus="icon"
              accountStatus={{
                smallScreen: "avatar",
                largeScreen: "full",
              }}
              showBalance={{
                smallScreen: false,
                largeScreen: true,
              }}
            />
          </div>
        </nav>
      </div>
    </header>
  );
}
