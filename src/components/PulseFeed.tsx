"use client";

import { useLatestPulses, usePulseCount, usePulseEvents } from "@/hooks/useMonadPulse";
import PulseCard from "./PulseCard";

export default function PulseFeed() {
  const { pulses, isLoading, refetch } = useLatestPulses();
  const { count } = usePulseCount();

  // Auto-refetch when a new pulse event is detected
  usePulseEvents(() => {
    refetch();
  });

  // Reverse to show newest first
  const sortedPulses = [...pulses].reverse();

  return (
    <div className="glass-panel-intense p-6 sm:p-8 animate-fade-in-up" id="pulse-feed-panel">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M22 12h-4l-3 9L9 3l-3 9H2"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-white">Pulse Feed</h2>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-white/40 text-sm font-medium">
            {count.toString()} total
          </span>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex flex-col items-center justify-center py-16 gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-neon-pink/30 border-t-neon-pink animate-spin" />
          <p className="text-white/40 text-sm">Loading pulses...</p>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && sortedPulses.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-pink/10 to-purple-500/10 flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-neon-pink/40">
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill="currentColor"
              />
            </svg>
          </div>
          <div className="text-center">
            <p className="text-white/50 text-sm mb-1">No pulses yet</p>
            <p className="text-white/30 text-xs">Be the first to send a pulse!</p>
          </div>
        </div>
      )}

      {/* Pulse List */}
      {!isLoading && sortedPulses.length > 0 && (
        <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
          {sortedPulses.map((pulse, index) => (
            <PulseCard
              key={`${pulse.sender}-${pulse.timestamp}-${index}`}
              sender={pulse.sender}
              receiver={pulse.receiver}
              message={pulse.message}
              amount={pulse.amount}
              timestamp={Number(pulse.timestamp)}
              index={index}
            />
          ))}
        </div>
      )}
    </div>
  );
}
