"use client";

import { useState, useEffect } from "react";
import { useAccount } from "wagmi";
import { useSendPulse } from "@/hooks/useMonadPulse";
import { isValidAddress } from "@/lib/utils";

export default function SendPulse() {
  const { isConnected } = useAccount();
  const { sendPulse, isWritePending, isConfirming, isConfirmed, txHash, error, reset } =
    useSendPulse();

  const [receiver, setReceiver] = useState("");
  const [message, setMessage] = useState("");
  const [amount, setAmount] = useState("");
  const [sending, setSending] = useState(false);

  // Reset form after successful send
  useEffect(() => {
    if (isConfirmed) {
      setTimeout(() => {
        setReceiver("");
        setMessage("");
        setAmount("");
        setSending(false);
        reset();
      }, 3000);
    }
  }, [isConfirmed, reset]);

  const handleSend = () => {
    if (!receiver || !message || !amount) return;
    if (!isValidAddress(receiver)) return;
    if (parseFloat(amount) <= 0) return;

    setSending(true);
    sendPulse(receiver, message, amount);
  };

  const isLoading = isWritePending || isConfirming;
  const charCount = message.length;

  return (
    <div className="glass-panel-intense p-6 sm:p-8 animate-fade-in-up" id="send-pulse-panel">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-pink to-purple-500 flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-white">Send a Pulse</h2>
      </div>

      <div className="space-y-4">
        {/* Receiver Address */}
        <div>
          <label
            htmlFor="receiver-address"
            className="block text-sm font-medium text-white/50 mb-2"
          >
            Receiver Address
          </label>
          <input
            id="receiver-address"
            type="text"
            placeholder="0x..."
            value={receiver}
            onChange={(e) => setReceiver(e.target.value)}
            className="glass-input w-full px-4 py-3 text-sm font-mono"
            disabled={isLoading}
          />
          {receiver && !isValidAddress(receiver) && (
            <p className="text-red-400 text-xs mt-1.5 ml-1">Invalid Ethereum address</p>
          )}
        </div>

        {/* Amount */}
        <div>
          <label htmlFor="mon-amount" className="block text-sm font-medium text-white/50 mb-2">
            Amount
          </label>
          <div className="relative">
            <input
              id="mon-amount"
              type="number"
              placeholder="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="glass-input w-full px-4 py-3 pr-16 text-sm"
              disabled={isLoading}
              step="0.001"
              min="0"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold neon-text-pink">
              MON
            </span>
          </div>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="pulse-message" className="block text-sm font-medium text-white/50 mb-2">
            Message
          </label>
          <textarea
            id="pulse-message"
            placeholder="Happy birthday! 🎉"
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, 500))}
            className="glass-input w-full px-4 py-3 text-sm resize-none h-28"
            disabled={isLoading}
          />
          <div className="flex justify-end mt-1">
            <span
              className={`text-xs ${
                charCount > 450 ? "text-neon-pink" : "text-white/30"
              }`}
            >
              {charCount}/500
            </span>
          </div>
        </div>

        {/* Send Button */}
        <button
          id="send-pulse-button"
          onClick={handleSend}
          disabled={
            !isConnected ||
            isLoading ||
            !receiver ||
            !message ||
            !amount ||
            !isValidAddress(receiver) ||
            parseFloat(amount || "0") <= 0
          }
          className={`btn-pulse w-full text-base send-ripple ${sending ? "sending" : ""}`}
        >
          {!isConnected
            ? "Connect Wallet First"
            : isWritePending
            ? "Confirm in Wallet..."
            : isConfirming
            ? "Sending Pulse..."
            : isConfirmed
            ? "✓ Pulse Sent!"
            : "Send Pulse ⚡"}
        </button>

        {/* Status Messages */}
        {isConfirmed && txHash && (
          <div className="glass-panel p-4 text-center animate-fade-in">
            <p className="text-green-400 text-sm font-medium mb-1">
              🎉 Pulse delivered successfully!
            </p>
            <a
              href={`https://testnet.monadscan.com/tx/${txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-neon-pink hover:text-neon-pink-light transition-colors underline underline-offset-2"
            >
              View on Monadscan →
            </a>
          </div>
        )}

        {error && (
          <div className="glass-panel p-4 animate-fade-in">
            <p className="text-red-400 text-sm">
              {error.message?.includes("User rejected")
                ? "Transaction cancelled by user."
                : error.message?.includes("insufficient")
                ? "Insufficient MON balance."
                : "Transaction failed. Please try again."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
