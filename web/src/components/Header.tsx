import { Link } from 'react-router-dom';

const sections = ['Plan', 'Lift', 'Form', 'Progress'];

export default function Header() {
  return (
    <header className="pad absolute inset-x-0 top-0 z-10 flex items-center gap-8 py-6 text-lg font-semibold">
      <Link to="/" className="big mr-auto text-2xl">GymBaazi</Link>
      <nav aria-label="Main" className="flex gap-8">
        {sections.map((name) => (
          <Link key={name} to={`/#${name.toLowerCase()}`} className="link hidden decoration-transparent hover:decoration-current md:block">{name}</Link>
        ))}
        <Link to="/help" className="link decoration-transparent hover:decoration-current">Help</Link>
      </nav>
    </header>
  );
}
