import { useState, type FormEvent, type ReactNode } from 'react';
import {
  FaGithub, FaLinkedin, FaGoogleScholar, FaOrcid, FaPython, FaKaggle,
  FaXTwitter, FaInstagram, FaFacebook, FaGlobe, FaEnvelope, FaArrowUpRightFromSquare,
  FaArrowRight, FaArrowDown, FaCode, FaDatabase, FaLayerGroup, FaMicroscope,
  FaSeedling, FaPalette, FaWrench, FaTerminal, FaCopy, FaCheck, FaLocationDot,
} from 'react-icons/fa6';
import type { IconType } from 'react-icons';
import { profiles, projects, packages, skills, type Category } from './data';
import { executeQuery, examples, type QueryResult } from './console.mjs';

const icons: Record<string, IconType> = {
  github: FaGithub, linkedin: FaLinkedin, scholar: FaGoogleScholar, orcid: FaOrcid,
  pypi: FaPython, kaggle: FaKaggle, x: FaXTwitter, instagram: FaInstagram, facebook: FaFacebook,
  portfolio: FaGlobe, database: FaDatabase, layers: FaLayerGroup, health: FaMicroscope,
  plant: FaSeedling, code: FaCode, palette: FaPalette, tools: FaWrench
};

const nav = [
  ['Open source', '#open-source'], ['Research', '#research'], ['Projects', '#projects'],
  ['Profiles', '#profiles']
];

function ExternalLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function SectionTitle({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return <header className="section-title">
    <div className="eyebrow"><span className="accent-line" />{label}</div>
    <h2>{title}</h2>
    {intro && <p>{intro}</p>}
  </header>;
}

function CopyCommand({ command }: { command: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  async function copy() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(command);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  }
  return <div className="copy-wrap">
    <div className="command"><code><span>$</span> {command}</code><button type="button" aria-label={status === 'copied' ? 'Copied' : 'Copy install command'} title="Copy install command" onClick={copy}>{status === 'copied' ? <FaCheck /> : <FaCopy />}</button></div>
    {status !== 'idle' && <small className="copy-status" role="status">{status === 'copied' ? 'Copied to clipboard.' : 'Select and copy the command above.'}</small>}
  </div>;
}

function QueryConsole() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<QueryResult>(() => executeQuery(examples[1]));
  const [lastQuery, setLastQuery] = useState(examples[1]);

  function run(value: string) {
    const next = executeQuery(value);
    setResult(next);
    setLastQuery(next.kind === 'clear' ? '' : value.trim());
    setQuery('');
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    run(query);
  }

  return <div className="terminal">
    <div className="terminal-bar"><div className="terminal-dots" aria-hidden="true"><i/><i/><i/></div><span><FaTerminal aria-hidden="true" /> dataloom / query demo</span><span className="terminal-mode">READ ONLY</span></div>
    <div className="terminal-body">
      <div className="terminal-samples" aria-label="Example queries">
        {examples.map((sample, i) => <button type="button" key={sample} onClick={() => run(sample)}>{['Profile', 'Packages', 'Projects', 'Help'][i]}</button>)}
      </div>
      <div className="terminal-output" aria-live="polite" aria-atomic="true">
        {lastQuery && <p className="executed"><span aria-hidden="true">›</span> {lastQuery}</p>}
        {result.kind === 'table' && <><div className="result-scroll" tabIndex={0} aria-label="Query results"><table><thead><tr>{result.columns.map((column, i) => <th scope="col" key={i}>{column}</th>)}</tr></thead><tbody>{result.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody></table></div><p className="result-count">{result.rows.length} row{result.rows.length === 1 ? '' : 's'} returned</p></>}
        {(result.kind === 'message' || result.kind === 'error') && <p className={result.kind === 'error' ? 'error' : 'result-count'}>{result.text}</p>}
        {result.kind === 'clear' && <p className="result-count">Console cleared.</p>}
      </div>
      <form className="terminal-form" onSubmit={submit}>
        <label htmlFor="query"><span className="sr-only">Enter a query</span><span aria-hidden="true">sql&gt;</span></label>
        <input id="query" value={query} onChange={e => setQuery(e.target.value)} placeholder="SELECT name FROM packages;" autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={240} />
        <button type="submit">Run <span aria-hidden="true">↵</span></button>
        <button type="button" className="clear-button" onClick={() => run('CLEAR;')}>Clear</button>
      </form>
    </div>
  </div>;
}

function ProjectList() {
  const [filter, setFilter] = useState<'All' | Category>('All');
  const categories: ('All' | Category)[] = ['All', 'Medical AI', 'Agriculture', 'Software'];
  const visible = filter === 'All' ? projects : projects.filter(project => project.category === filter);
  return <>
    <div className="filter-row" aria-label="Filter projects">
      {categories.map(category => <button key={category} type="button" aria-pressed={filter === category} className={filter === category ? 'active' : ''} onClick={() => setFilter(category)}>{category}</button>)}
      <span className="filter-count" aria-live="polite">{visible.length} project{visible.length !== 1 && 's'}</span>
    </div>
    <div className="project-grid">
      {visible.map(project => {
        const Icon = icons[project.symbol] || FaCode;
        return <article className="project-card surface" key={project.name}>
          <div className="project-top"><span className="icon-tile"><Icon aria-hidden="true" /></span><span className="meta">{project.category}</span></div>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <ul className="tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
          <ExternalLink className="text-link" href={project.url}>{project.action}<FaArrowUpRightFromSquare aria-hidden="true" /></ExternalLink>
        </article>;
      })}
    </div>
  </>;
}

export default function Blog() {
  return <div className="site">
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="site-header">
      <div className="shell nav-inner">
        <a className="wordmark" href="#top" aria-label="Crispen Gari, home"><span className="brand-mark" aria-hidden="true">cg<span>.</span></span><span>Crispen Gari</span></a>
        <nav aria-label="Main navigation">{nav.map(([text, target]) => <a key={target} href={target}>{text}</a>)}</nav>
        <a className="nav-contact" href="#contact">Contact</a>
      </div>
    </header>
    <main id="main">
      <section className="hero shell" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> AI researcher &amp; full-stack developer</p>
          <h1 id="hero-title">Tinashe Crispen<br className="desktop-break" /> Garidzira<span>.</span></h1>
          <p className="hero-lead">I build AI for <strong>healthcare and agriculture</strong>, from the model and research notebook to the API and mobile application.</p>
          <p className="hero-bio">Creator of <a href="#axonella">Axonella</a> and <a href="#packages">dataloom</a>. I work with PyTorch, computer vision, type-safe APIs, GraphQL and tRPC.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore my work <FaArrowDown aria-hidden="true" /></a>
            <ExternalLink className="button secondary" href={profiles[1].url}>Google Scholar <FaArrowUpRightFromSquare aria-hidden="true" /></ExternalLink>
          </div>
          <div className="hero-socials" aria-label="Featured profiles">
            {profiles.slice(0, 6).map(profile => {
              const Icon = icons[profile.key];
              return <ExternalLink className="social-shortcut" key={profile.key} href={profile.url}><Icon aria-hidden="true" /><span>{profile.name}</span></ExternalLink>;
            })}
          </div>
        </div>
        <div className="hero-photo">
          <figure className="portrait">
            <img src="/square-image.jpg" alt="Tinashe Crispen Garidzira wearing a suit" width="1200" height="1200" fetchPriority="high" />
            <figcaption><span className="portrait-name">Crispen Gari</span><span><FaLocationDot aria-hidden="true" /> South Africa</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="section shell feature-section" id="open-source">
        <SectionTitle label="Open source" title="Tools I build for developers." intro="Python libraries for model development, data workflows and reproducible research." />
        <article className="axonella-card surface" id="axonella">
          <div className="axonella-text">
            <div className="package-label"><FaLayerGroup aria-hidden="true" /><span>Featured package</span><span className="release">v0.1.0 release</span></div>
            <h3>Axonella</h3>
            <p className="feature-lead">Train, fine-tune and extract features with PairScaleNet in PyTorch.</p>
            <p>Choose between the Small and Large architectures, initialise models from scratch or use my pretrained Medical Atlas weights for your own classification tasks.</p>
            <div className="metrics">
              <div><strong>233</strong><span>Medical image labels</span></div>
              <div><strong>2</strong><span>Model variants</span></div>
              <div><strong>2.21 <small>MiB</small></strong><span>Small checkpoint</span></div>
            </div>
            <div className="feature-links">
              <ExternalLink href="https://axonella.readthedocs.io/en/latest/" className="button primary">Read the docs <FaArrowUpRightFromSquare aria-hidden="true" /></ExternalLink>
              <ExternalLink href="https://pypi.org/project/axonella/" className="button secondary"><FaPython aria-hidden="true" /> PyPI</ExternalLink>
              <ExternalLink href="https://github.com/CrispenGari/axonella" className="text-link"><FaGithub aria-hidden="true" /> Source</ExternalLink>
            </div>
          </div>
          <div className="code-panel">
            <div className="code-title"><div className="terminal-dots" aria-hidden="true"><i/><i/><i/></div><span>transfer_learning.py</span><span>PY</span></div>
            <CopyCommand command="pip install axonella" />
            <pre aria-label="Axonella transfer learning example"><code>
              <span className="code-keyword">from</span>{' axonella.vision '}<span className="code-keyword">import</span>{' PairScaleNetSmall\n\n'}
              <span className="code-comment"># Fine-tune on your own classes</span>{'\nmodel = '}<span className="code-type">PairScaleNetSmall</span>{'(\n    weight='}<span className="code-string">"default"</span>{',\n    num_classes='}<span className="code-number">3</span>{',\n    freeze_backbone='}<span className="code-number">True</span>{',\n)\n'}
            </code></pre>
            <div className="code-footer">Python 3.10+ <span>·</span> PyTorch 2.6+ <span>·</span> MIT</div>
          </div>
        </article>
        <div id="packages" className="package-grid">
          {packages.map(pkg => {
            const Icon = icons[pkg.symbol];
            return <article className="surface package-card" key={pkg.name}>
              <div className="project-top"><span className="icon-tile"><Icon aria-hidden="true" /></span><span className="meta">{pkg.kind}</span></div>
              <h3>{pkg.name}</h3><p>{pkg.description}</p>
              <CopyCommand command={pkg.install} />
              <div className="package-links"><ExternalLink className="text-link" href={pkg.docs}>Documentation <FaArrowUpRightFromSquare aria-hidden="true" /></ExternalLink><ExternalLink className="text-link muted-link" href={pkg.pypi}>PyPI <FaArrowUpRightFromSquare aria-hidden="true" /></ExternalLink></div>
            </article>;
          })}
        </div>
      </section>

      <section className="section research-section" id="research">
        <div className="shell">
          <SectionTitle label="My research" title="Making AI reliable in real settings." intro="My interests centre on medical image analysis, agricultural intelligence and efficient deep learning." />
          <div className="research-grid">
            <article className="surface research-card research-main">
              <div className="eyebrow"><FaMicroscope aria-hidden="true" /> 2027 research focus</div>
              <h3>Uncertainty-aware breast ultrasound classification</h3>
              <p className="research-question">When a model predicts with high confidence, can we trust that confidence on a new dataset?</p>
              <p>I plan to examine how uncertainty estimation, calibration and cross-dataset evaluation can help identify unreliable predictions. My aim is to explore reliable models for mobile and resource-constrained settings.</p>
              <ul className="tags"><li>Medical imaging</li><li>Uncertainty estimation</li><li>External validation</li></ul>
              <ExternalLink className="text-link" href={profiles[1].url}>Publications on Google Scholar <FaArrowUpRightFromSquare aria-hidden="true" /></ExternalLink>
            </article>
            <article className="surface research-card architecture-card">
              <div className="eyebrow"><FaLayerGroup aria-hidden="true" /> Computer vision</div>
              <h3>PairScaleNet</h3>
              <p>Compact convolutional networks developed for efficient image classification and transfer learning.</p>
              <ExternalLink className="architecture-figure" href="https://github.com/CrispenGari/PairScaleNet"><img src="/images/pairscalenet-small.png" alt="PairScaleNet Small architecture showing convolutional stages and a 233-class classifier" width="2500" height="991" loading="lazy" /></ExternalLink>
              <div className="architecture-caption"><small>PairScaleNet-Small · medical classification</small><ExternalLink className="text-link" href="https://github.com/CrispenGari/PairScaleNet">View architecture <FaArrowUpRightFromSquare aria-hidden="true" /></ExternalLink></div>
            </article>
          </div>
          <div className="research-note"><FaSeedling aria-hidden="true" /><div><h3>AI for agriculture</h3><p>I also explore computer vision and machine learning for crop disease identification, agricultural monitoring and mobile decision-support applications.</p></div><a href="#projects" className="text-link">See applications <FaArrowRight aria-hidden="true" /></a></div>
          <p className="research-disclaimer">My medical AI models and prototypes are intended for research. They are not clinically validated diagnostic tools.</p>
        </div>
      </section>

      <section className="section shell" id="projects">
        <SectionTitle label="Selected work" title="Research into working software." intro="Experiments, models, datasets and applications across healthcare, agriculture and full-stack development." />
        <ProjectList />
      </section>

      <section className="section shell skills-section" id="skills">
        <SectionTitle label="Engineering" title="My technology stack." intro="I enjoy designing systems across the full stack, competing in hackathons and presenting my work. My development interests include GraphQL APIs and end-to-end type safety with tRPC." />
        <div className="skill-grid">{skills.map((group, i) => {
          const Icon = [FaMicroscope, FaCode, FaTerminal, FaDatabase][i];
          return <article className="skill-card surface" key={group.title}><h3><Icon aria-hidden="true" /> {group.title}</h3><ul className="tags">{group.values.map(skill => <li key={skill}>{skill}</li>)}</ul></article>;
        })}</div>
      </section>

      <section className="section console-section" id="console">
        <div className="shell console-layout">
          <div><SectionTitle label="Try a query" title="A little SQL playground." intro="Explore my packages, projects and profile using a few read-only queries." /><p className="console-description">This is a browser-based demo inspired by <ExternalLink href="https://dataloom-py.readthedocs.io/en/latest/">dataloom</ExternalLink>. It reads a small local table without a database connection.</p></div>
          <QueryConsole />
        </div>
      </section>

      <section className="section shell" id="profiles">
        <SectionTitle label="Find me online" title="Research, code & community." intro="Explore my publications, repositories, datasets, packages and social profiles." />
        <div className="profile-grid">
          {profiles.map(profile => {
            const Icon = icons[profile.key];
            return <ExternalLink key={profile.key} href={profile.url} className="profile-card surface"><span className="profile-icon"><Icon aria-hidden="true" /></span><div><h3>{profile.name}</h3><span className="profile-handle">{profile.handle}</span><p>{profile.description}</p></div><FaArrowUpRightFromSquare className="profile-arrow" aria-hidden="true" /></ExternalLink>;
          })}
        </div>
      </section>

      <section className="section contact-section shell" id="contact">
        <div className="contact-card surface"><div><div className="eyebrow"><span className="accent-line"/> Get in touch</div><h2>Let’s collaborate.</h2><p>Interested in computer vision research, open-source software or building an AI-powered application together?</p></div><div className="contact-actions"><a className="button primary" href="mailto:crispengari@gmail.com"><FaEnvelope aria-hidden="true" /> Email me <FaArrowRight aria-hidden="true" /></a><ExternalLink href={profiles[2].url} className="button secondary"><FaLinkedin aria-hidden="true" /> Connect on LinkedIn</ExternalLink><a href="tel:+27652305879" className="phone-link">+27 65 230 5879</a></div></div>
      </section>
    </main>
    <footer className="site-footer"><div className="shell footer-inner"><a className="wordmark" href="#top"><span className="brand-mark" aria-hidden="true">cg<span>.</span></span><span>Crispen Gari</span></a><p>© {new Date().getFullYear()} Tinashe Crispen Garidzira</p><a className="text-link" href="#top">Back to top ↑</a></div></footer>
  </div>;
}
