import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Page from './components/Page';
import { paint } from './lib/plates';
import Home from './pages/Home';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import Help from './pages/Help';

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
    <Page className="bg-red" plate={paint.Blue} title="This page doesn’t exist" note="The link may be old or mistyped.">
      <Link to="/" className="button-dark">Go to the home page</Link>
    </Page>
  );
}

function App() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    document.title = titles[pathname.replace(/(.)\/$/, '$1')] ?? 'Page not found | GymBaazi';
    const section = hash && document.getElementById(hash.slice(1));
    if (section) section.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/help" element={<Help title="Help Center" />} />
          <Route path="/contact" element={<Help title="Contact Us" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
