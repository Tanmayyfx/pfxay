import { useEffect, useState } from 'react';

export default function FirmLogo({ firm, size = 'md' }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [firm?.logoUrl]);

  const sizes = {
    sm: 'h-10 w-10 rounded-2xl text-sm',
    md: 'h-14 w-14 rounded-2xl text-base',
    lg: 'h-16 w-16 rounded-3xl text-lg',
  };

  const className = `flex shrink-0 items-center justify-center overflow-hidden border border-slate-100 bg-white shadow-sm ${sizes[size] || sizes.md}`;
  const logoUrl = String(firm?.logoUrl || '').trim();
  const fallbackMark = firm?.logoMark || firm?.name?.slice(0, 2)?.toUpperCase() || 'PX';

  if (logoUrl && !failed) {
    return (
      <div className={className} title={firm?.name || 'Firm logo'}>
        <img
          src={logoUrl}
          alt={`${firm?.name || 'Firm'} logo`}
          className="h-full w-full object-cover"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
        />
      </div>
    );
  }

  return (
    <div className={`${className} bg-ink font-black text-white`} title={firm?.name || 'Firm logo fallback'}>
      {fallbackMark}
    </div>
  );
}
