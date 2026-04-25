"use client";

import { truncateAddress, formatMON, timeAgo } from "@/lib/utils";

interface PulseCardProps {
  sender: string;
  receiver: string;
  message: string;
  amount: bigint;
  timestamp: number;
  index: number;
}

export default function PulseCard({
  sender,
  receiver,
  message,
  amount,
  timestamp,
  index,
}: PulseCardProps) {
  return (
    <div
      className="pulse-card glass-panel p-4 sm:p-5 group"
      style={{ animationDelay: `${index * 0.05}s` }}
      id={`pulse-card-${index}`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        {/* Sender → Receiver */}
        <div className="flex items-center gap-2 text-sm min-w-0">
          <a
            href={`https://testnet.monadscan.com/address/${sender}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 hover:text-white font-mono text-xs transition-colors"
          >
            {truncateAddress(sender)}
          </a>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            className="text-neon-pink flex-shrink-0"
          >
            <path
              d="M5 12h14M12 5l7 7-7 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <a
            href={`https://testnet.monadscan.com/address/${receiver}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 hover:text-white font-mono text-xs transition-colors"
          >
            {truncateAddress(receiver)}
          </a>
        </div>

        {/* Amount */}
        <span className="neon-text-pink text-sm font-semibold whitespace-nowrap">
          {formatMON(amount)} MON
        </span>
      </div>

      {/* Message */}
      <p className="text-white/80 text-sm leading-relaxed mb-3 break-words">
        {message}
      </p>

      {/* Timestamp */}
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-neon-pink/40" />
        <span className="text-white/30 text-xs">{timeAgo(timestamp)}</span>
      </div>
    </div>
  );
}
