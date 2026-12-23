import { useState } from 'react';
import { Check, Copy, Link2 } from 'lucide-react';
import { getSectionUrl } from '../utils/getSiteUrl';

interface PageUrlLineProps {
  section?: string;
  tone?: 'light' | 'dark';
  className?: string;
}

export function PageUrlLine({
  section,
  tone = 'light',
  className = '',
}: PageUrlLineProps) {
  const [copied, setCopied] = useState(false);
  const url = getSectionUrl(section);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const isDark = tone === 'dark';

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-xs ${
        isDark
          ? 'border-white/12 text-white/65'
          : 'border-[#0D261D]/10 text-[#465850]'
      } ${className}`}
    >
      <a
        href={url}
        className={`inline-flex min-w-0 items-center gap-2 transition-colors ${
          isDark ? 'hover:text-[#D4AF37]' : 'hover:text-[#8C6A19]'
        }`}
      >
        <Link2
          className={`h-3.5 w-3.5 shrink-0 ${
            isDark ? 'text-[#D4AF37]/85' : 'text-[#8C6A19]'
          }`}
          aria-hidden="true"
        />
        <span className="truncate font-medium">{url}</span>
      </a>

      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy URL ${url}`}
        className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 font-medium transition-colors cursor-pointer ${
          isDark
            ? 'text-white/70 hover:text-[#D4AF37]'
            : 'text-[#465850] hover:text-[#0D261D]'
        }`}
      >
        {copied ? (
          <>
            <Check
              className={`h-3.5 w-3.5 ${
                isDark ? 'text-[#D4AF37]' : 'text-[#8C6A19]'
              }`}
              aria-hidden="true"
            />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy link</span>
          </>
        )}
      </button>
    </div>
  );
}
