/**
 * Truncate an Ethereum address to 0x1234...abcd format.
 */
export function truncateAddress(address: string): string {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

/**
 * Format a wei value to a human-readable MON string.
 */
export function formatMON(weiValue: bigint): string {
  const ethValue = Number(weiValue) / 1e18;
  if (ethValue >= 1) return ethValue.toFixed(4);
  if (ethValue >= 0.01) return ethValue.toFixed(4);
  if (ethValue >= 0.0001) return ethValue.toFixed(6);
  return ethValue.toExponential(2);
}

/**
 * Format a UNIX timestamp into a relative time string (e.g. "2 min ago").
 */
export function timeAgo(timestamp: number): string {
  const now = Math.floor(Date.now() / 1000);
  const diff = now - timestamp;

  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return new Date(timestamp * 1000).toLocaleDateString();
}

/**
 * Validate an Ethereum address.
 */
export function isValidAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}
