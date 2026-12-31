import { Link } from 'react-router-dom';
import { FaArrowLeft, FaTerminal } from 'react-icons/fa6';

export default function NotFound() {
  return <main className="not-found shell"><div className="surface not-found-card"><div className="eyebrow"><FaTerminal aria-hidden="true" /> Route unavailable</div><h1>4<span>0</span>4</h1><h2>This page could not be found.</h2><p>The URL may be out of date. Return to my portfolio to find research, projects and profiles.</p><Link className="button primary" to="/"><FaArrowLeft aria-hidden="true"/> Home</Link></div></main>;
}
