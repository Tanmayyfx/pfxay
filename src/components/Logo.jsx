import { Link } from 'react-router-dom';
import { getSiteContent } from '../utils/storage.js';

export default function Logo({ compact = false }) {
  const content = getSiteContent();
  const brandLogo = content.brandLogoUrl || '/propfirm-xray-logo.png';

  return (
    <Link to="/" className="flex items-center gap-3" aria-label="PropFirm Xray home">
      <img
        src={brandLogo}
        alt={`${content.brandName || 'PropFirm Xray'} logo`}
        className="h-11 w-11 rounded-2xl object-cover shadow-sm ring-1 ring-pink-100"
        loading="eager"
        referrerPolicy="no-referrer"
        onError={(event) => { event.currentTarget.src = '/propfirm-xray-logo.png'; }}
      />
      {!compact && (
        <div className="leading-tight">
          <p className="text-base font-black tracking-tight text-ink">{content.brandName || 'PropFirm Xray'}</p>
          <p className="text-[11px] font-medium text-muted">{content.tagline || 'Trust the Scan, Not the Hype.'}</p>
        </div>
      )}
    </Link>
  );
}
