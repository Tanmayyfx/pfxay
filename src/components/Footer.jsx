import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-x py-10">
        <div className="grid gap-8 md:grid-cols-[1.3fr_.7fr_.7fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xl text-sm leading-6 text-muted">
              PropFirm Xray provides independent research and community-submitted information. Always verify firm rules directly before purchasing. Some links may be affiliate links.
            </p>
          </div>
          <div>
            <p className="font-black text-ink">Pages</p>
            <div className="mt-4 grid gap-2 text-sm text-muted">
              <Link to="/run-xray" className="hover:text-pinkx">Run Xray</Link>
              <Link to="/deals" className="hover:text-pinkx">Deals</Link>
              <Link to="/submit-report" className="hover:text-pinkx">Submit Report</Link>
            </div>
          </div>
          <div>
            <p className="font-black text-ink">Access</p>
            <div className="mt-4 grid gap-2 text-sm text-muted">
              <Link to="/admin" className="hover:text-pinkx">Admin Panel</Link>
              <a href="mailto:hello@propfirmxray.com" className="hover:text-pinkx">hello@propfirmxray.com</a>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} PropFirm Xray. All rights reserved.</p>
          <p>Demo data can be edited from the admin panel.</p>
        </div>
      </div>
    </footer>
  );
}
