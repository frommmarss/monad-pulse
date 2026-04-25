"use client";

import { useReadContract, useWriteContract, useWaitForTransactionReceipt, useWatchContractEvent } from "wagmi";
import { parseEther } from "viem";
import { MONAD_PULSE_ADDRESS, MONAD_PULSE_ABI } from "@/lib/contract";
import { useState, useCallback } from "react";

// ──────────────────────────────────────────────
//  Read: Get latest pulses
// ──────────────────────────────────────────────

export function useLatestPulses() {
  const result = useReadContract({
    address: MONAD_PULSE_ADDRESS,
    abi: MONAD_PULSE_ABI,
    functionName: "getLatestPulses",
    args: [BigInt(50)],
    query: {
      refetchInterval: 10000, // refetch every 10s
    },
  });

  return {
    pulses: result.data ?? [],
    isLoading: result.isLoading,
    error: result.error,
    refetch: result.refetch,
  };
}

// ──────────────────────────────────────────────
//  Read: Get pulse count
// ──────────────────────────────────────────────

export function usePulseCount() {
  const result = useReadContract({
    address: MONAD_PULSE_ADDRESS,
    abi: MONAD_PULSE_ABI,
    functionName: "getPulseCount",
    query: {
      refetchInterval: 10000,
    },
  });

  return {
    count: result.data ?? BigInt(0),
    isLoading: result.isLoading,
  };
}

// ──────────────────────────────────────────────
//  Write: Send a pulse
// ──────────────────────────────────────────────

export function useSendPulse() {
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>();

  const { writeContract, isPending: isWritePending, error: writeError, reset } = useWriteContract();

  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash: txHash,
  });

  const sendPulse = useCallback(
    (receiver: string, message: string, amountInMON: string) => {
      setTxHash(undefined);
      writeContract(
        {
          address: MONAD_PULSE_ADDRESS,
          abi: MONAD_PULSE_ABI,
          functionName: "sendPulse",
          args: [receiver as `0x${string}`, message],
          value: parseEther(amountInMON),
        },
        {
          onSuccess: (hash) => {
            setTxHash(hash);
          },
        }
      );
    },
    [writeContract]
  );

  const resetState = useCallback(() => {
    setTxHash(undefined);
    reset();
  }, [reset]);

  return {
    sendPulse,
    isWritePending,
    isConfirming,
    isConfirmed,
    txHash,
    error: writeError,
    reset: resetState,
  };
}

// ──────────────────────────────────────────────
//  Watch: NewPulse events
// ──────────────────────────────────────────────

export function usePulseEvents(onNewPulse?: () => void) {
  useWatchContractEvent({
    address: MONAD_PULSE_ADDRESS,
    abi: MONAD_PULSE_ABI,
    eventName: "NewPulse",
    onLogs: () => {
      onNewPulse?.();
    },
  });
}
