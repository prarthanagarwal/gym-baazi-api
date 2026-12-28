import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import Help from './pages/Help';
import Contact from './pages/Contact';

const homeTitle = 'GymBaazi: your no fuss gym buddy';
const titles: Record<string, string> = {
  '/': homeTitle,
  '/terms': 'Terms of Service | GymBaazi',
  '/privacy': 'Privacy Policy | GymBaazi',
  '/help': 'Help Center | GymBaazi',
  '/contact': 'Contact | GymBaazi',
};

function NotFound() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 text-center">
      <h1 className="text-4xl font-bold mb-4">This page doesn't exist</h1>
      <p className="text-lg mb-8">The link may be old or mistyped.</p>
      <Link to="/" className="underline font-medium">Go to the home page</Link>
    </div>
  );
}

function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = titles[pathname.replace(/(.)\/$/, '$1')] ?? 'Page not found | GymBaazi';
    const section = hash && document.getElementById(hash.slice(1));
    if (section) section.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col font-sans text-light-text dark:text-dark-text bg-light-background dark:bg-dark-background selection:bg-accent selection:text-white">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/help" element={<Help />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
