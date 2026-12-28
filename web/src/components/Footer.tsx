import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="pad floor relative z-[2] overflow-hidden pt-16">
      <div className="flex flex-wrap items-center justify-between gap-x-16 gap-y-8">
        <div className="flex items-center gap-4">
          <img src="/logo.webp" alt="GymBaazi logo" width="64" height="64" className="rounded-[15px]" />
          <p className="text-xl font-semibold">your no fuss gym buddy</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-4 font-semibold">
          <Link to="/help" className="link">Help</Link>
          <Link to="/privacy" className="link">Privacy</Link>
          <Link to="/terms" className="link">Terms</Link>
          <a href="/docs" className="link">API</a>
        </nav>
      </div>
      <p className="mt-10 text-base text-steel">© 2026 GymBaazi. All rights reserved.</p>
      <p className="big mt-2 pb-6 text-[13.9vw] leading-[1.15]" aria-hidden="true">GymBaazi</p>
    </footer>
  );
}
