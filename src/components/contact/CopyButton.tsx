'use client';

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  value: string;
  ariaLabel: string;
  copiedLabel: string;
  className: string;
}

export function CopyButton({
  value,
  ariaLabel,
  copiedLabel,
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <button
      aria-label={ariaLabel}
      className={className}
      data-cursor={copied ? copiedLabel : ariaLabel}
      type="button"
      onClick={handleCopy}
    >
      {copied ? (
        <Check size={18} strokeWidth={2.5} aria-hidden="true" />
      ) : (
        <Copy size={18} aria-hidden="true" />
      )}
    </button>
  );
}
