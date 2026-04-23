import { useState } from 'react';

export function useCopyToClipboard(timeoutMs = 1800) {
  const [copied, setCopied] = useState(false);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), timeoutMs);
    } catch (error) {
      console.error('Failed to copy to clipboard', error);
    }
  };

  return { copied, copy };
}
