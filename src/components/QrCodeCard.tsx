import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { getSiteUrl } from '../utils/getSiteUrl';

type QrTarget = 'services' | 'portfolio' | 'home' | 'custom';

const TARGET_OPTIONS: { id: QrTarget; label: string; caption: string }[] = [
  { id: 'services', label: 'What I Do', caption: 'Scan to explore my services' },
  { id: 'portfolio', label: 'Portfolio', caption: 'Scan to view my portfolio' },
  { id: 'home', label: 'Full Site', caption: 'Scan to visit my website' },
  { id: 'custom', label: 'Custom URL', caption: 'Scan to connect' },
];

export function QrCodeCard() {
  const origin = getSiteUrl();

  const [target, setTarget] = useState<QrTarget>('services');
  const [customUrl, setCustomUrl] = useState(`${origin}/#services`);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [qrSvg, setQrSvg] = useState<string>('');
  const [copiedUrl, setCopiedUrl] = useState(false);

  const activeUrl =
    target === 'services'
      ? `${origin}/#services`
      : target === 'portfolio'
        ? `${origin}/#portfolio`
        : target === 'home'
          ? origin
          : customUrl.trim() || `${origin}/#services`;

  const activeCaption =
    TARGET_OPTIONS.find((opt) => opt.id === target)?.caption ||
    'Scan to explore what I do';

  useEffect(() => {
    let cancelled = false;

    const generate = async () => {
      try {
        const [dataUrl, svgString] = await Promise.all([
          QRCode.toDataURL(activeUrl, {
            width: 520,
            margin: 2,
            errorCorrectionLevel: 'M',
            color: {
              dark: '#0D261D',
              light: '#FFFFFF',
            },
          }),
          QRCode.toString(activeUrl, {
            type: 'svg',
            margin: 2,
            errorCorrectionLevel: 'M',
            color: {
              dark: '#0D261D',
              light: '#FFFFFF',
            },
          }),
        ]);

        if (!cancelled) {
          setQrDataUrl(dataUrl);
          setQrSvg(svgString);
        }
      } catch {
        if (!cancelled) {
          setQrDataUrl('');
          setQrSvg('');
        }
      }
    };

    generate();
    return () => {
      cancelled = true;
    };
  }, [activeUrl]);

  const handleDownloadPng = async () => {
    if (!qrDataUrl) return;

    // Render a print-ready branded PNG card with dark green border, gold rule, and caption
    const canvas = document.createElement('canvas');
    const width = 1000;
    const height = 1180;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Crisp white card background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    // Subtle dark green outer frame
    ctx.strokeStyle = '#0D261D';
    ctx.lineWidth = 18;
    ctx.strokeRect(24, 24, width - 48, height - 48);

    // Gold inner hairline
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 3;
    ctx.strokeRect(48, 48, width - 96, height - 96);

    // Load QR bitmap
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise<void>((resolve) => {
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = qrDataUrl;
    });

    const qrSize = 720;
    ctx.drawImage(img, (width - qrSize) / 2, 110, qrSize, qrSize);

    // Gold divider bar
    ctx.fillStyle = '#D4AF37';
    ctx.fillRect((width - 140) / 2, 875, 140, 4);

    // Name
    ctx.fillStyle = '#0D261D';
    ctx.textAlign = 'center';
    ctx.font = 'bold 52px Georgia, serif';
    ctx.fillText(PROFILE.fullName, width / 2, 955);

    // Role line
    ctx.fillStyle = '#8C6A19';
    ctx.font = '600 24px sans-serif';
    ctx.fillText(PROFILE.title, width / 2, 1002);

    // Scan caption
    ctx.fillStyle = '#465850';
    ctx.font = 'normal 26px sans-serif';
    ctx.fillText(activeCaption, width / 2, 1058);

    const link = document.createElement('a');
    link.download = 'Boy_Clintone_Onoka_QR_Card.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleDownloadSvg = () => {
    if (!qrSvg) return;
    const blob = new Blob([qrSvg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = 'Boy_Clintone_Onoka_QR.svg';
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(activeUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      setCopiedUrl(false);
    }
  };

  return (
    <div
      id="qr-code"
      className="mt-16 rounded-sm border border-[#D4AF37]/30 bg-[#133428] p-7 sm:p-9 scroll-mt-20"
    >
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
        {/* Left: Copy + Target Selector + Downloads */}
        <div className="md:col-span-8">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF37]">
            Scan & Share
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
            QR Code to What I Do
          </h3>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-white/75">
            Print this QR code on business cards, event posters, or proposals so clients can scan and go straight to your services, portfolio, or full website. Once you deploy on Vercel, switch to Custom URL to lock in your final domain.
          </p>

          {/* Target Segmented Buttons */}
          <div
            role="tablist"
            aria-label="QR code destination"
            className="mt-5 inline-flex flex-wrap items-center gap-1 rounded-sm border border-white/15 bg-[#0D261D] p-1"
          >
            {TARGET_OPTIONS.map((option) => {
              const active = target === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTarget(option.id)}
                  className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 rounded-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D4AF37] text-[#0D261D]'
                      : 'text-white/75 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {/* URL Display / Editable Custom Input */}
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
            {target === 'custom' ? (
              <input
                type="url"
                aria-label="Custom URL for QR code"
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                placeholder="https://boytone.org/#services"
                className="h-10 flex-1 rounded-sm border border-white/20 bg-[#0D261D] px-3.5 text-xs text-white placeholder:text-white/40 focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
              />
            ) : (
              <div className="flex h-10 flex-1 items-center truncate rounded-sm border border-white/15 bg-[#0D261D] px-3.5 text-xs text-white/80">
                <span className="truncate">{activeUrl}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-sm border border-white/20 px-4 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer"
            >
              {copiedUrl ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>Copied Link</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>

          {/* Download Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={!qrDataUrl}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-5 text-xs font-semibold tracking-wide text-[#0D261D] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E0BF55] disabled:opacity-50 cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download QR Card (PNG)</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadSvg}
              disabled={!qrSvg}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-[#D4AF37]/45 px-5 text-xs font-semibold tracking-wide text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 disabled:opacity-50 cursor-pointer"
            >
              <Download className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>Download Vector (SVG)</span>
            </button>
          </div>
        </div>

        {/* Right: Scannable QR Preview */}
        <div className="flex flex-col items-center md:col-span-4 md:items-end">
          <div className="w-full max-w-[230px] rounded-sm border-2 border-[#D4AF37] bg-white p-4 text-center shadow-lg">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR code linking to ${activeUrl}`}
                className="mx-auto aspect-square w-full rounded-xs"
              />
            ) : (
              <div className="flex aspect-square w-full items-center justify-center bg-[#F4F6F4] text-xs text-[#465850]">
                Generating QR...
              </div>
            )}
            <p className="mt-2.5 font-display text-base font-semibold text-[#0D261D]">
              {PROFILE.fullName}
            </p>
            <p className="text-[11px] font-medium text-[#8C6A19]">
              {activeCaption}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
