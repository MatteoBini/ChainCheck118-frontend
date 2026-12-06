import { ArrowLeft, ArrowUpRight, Download, FileText, LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PATHS } from '@/components/layout';

// PDF serviti da public/files: le fasi del caso didattico, nell'ordine del corso.
const DOCS = [
  {
    file: '1. Specifica dei requisiti.pdf',
    title: 'Specifica dei requisiti',
    text: 'Il problema, gli attori coinvolti e i requisiti funzionali e non funzionali del sistema.',
  },
  {
    file: '2. Progettazione del sistema.pdf',
    title: 'Progettazione del sistema',
    text: "L'architettura: componenti, modello dei dati, interfacce e scelte progettuali.",
  },
  {
    file: '3. Implementazione del sistema.pdf',
    title: 'Implementazione del sistema',
    text: 'Come il progetto è stato tradotto in codice: frontend, backend e smart contract.',
  },
  {
    file: '4. Testing.pdf',
    title: 'Testing',
    text: 'La strategia di verifica adottata e i risultati delle prove sul sistema.',
  },
  {
    file: '5. Scrittura di una breve relazione finale.pdf',
    title: 'Relazione finale',
    text: 'Una sintesi del lavoro svolto, dei risultati ottenuti e dei possibili sviluppi.',
  },
  {
    file: '6. Scelte di compromesso e possibili sviluppi futuri.pdf',
    title: '6. Limiti noti, scelte di compromesso e possibili sviluppi futuri',
    text: 'Una sintesi del lavoro svolto, dei risultati ottenuti e dei possibili sviluppi.',
  },
] as const;

const docHref = (file: string) => `/files/${encodeURIComponent(file)}`;

const ROLES = [
  { name: 'Soccorritore', text: 'Compila le checklist di turno e consulta le proprie segnalazioni.' },
  { name: 'Ispettore', text: 'Esegue le ispezioni a campione e le confronta con le checklist.' },
  { name: 'Operatore di centrale', text: 'Monitora lo stato dei mezzi, le discrepanze e il registro di audit.' },
] as const;

const STACK = [
  { area: 'Frontend', items: ['React 18', 'TypeScript', 'Vite', 'React Router'] },
  { area: 'Backend', items: ['Node.js 22', 'Express', 'Prisma', 'PostgreSQL 16', 'Zod', 'JWT'] },
  { area: 'Blockchain', items: ['Solidity 0.8.24', 'Hardhat', 'ethers.js 6'] },
  { area: 'Infrastruttura', items: ['Docker Compose', 'nginx', 'WebSocket'] },
] as const;

export function AboutPage() {
  return (
    <div className="lp ab">
      <header className="lp-bar">
        <Link to="/" className="sb-brand lp-brand ab-home" aria-label="ChainCheck118 – torna alla home">
          <span className="sb-brand-mark" aria-hidden="true">
            <LinkIcon size={16} strokeWidth={2} />
          </span>
          <span>
            ChainCheck<span className="sb-brand-sub">118</span>
          </span>
        </Link>
        <Link to={PATHS.login} className="btn lp-bar-btn">
          Accedi
        </Link>
      </header>

      <main className="ab-main">
        <Link to="/" className="link ab-back">
          <ArrowLeft size={15} aria-hidden="true" />
          Home
        </Link>

        <section className="ab-intro">
          <p className="lp-eyebrow">Il progetto</p>
          <h1 className="ab-title">Certificazione su blockchain delle checklist dei mezzi di soccorso</h1>
          <p className="lp-lead">
            ChainCheck118 è il progetto d'esame del corso di <strong>Tecnologie Internet</strong>{' '}
            (Università di Parma, Ingegneria Informatica, Elettronica e delle Telecomunicazioni). Nasce
            per rendere verificabili i controlli sulle ambulanze del servizio 118: chi ha controllato
            cosa e quando, senza possibilità di modificarlo a posteriori.
          </p>
        </section>

        <section className="ab-section" aria-labelledby="ab-docs">
          <h2 id="ab-docs" className="ab-h2">
            Documentazione di progetto
          </h2>
          <p className="ab-text ab-docs-lead">
            Il caso didattico è documentato in cinque fasi, dalla raccolta dei requisiti alla relazione
            finale. Ogni documento si apre nel browser o si può scaricare in PDF.
          </p>
          <ol className="ab-docs">
            {DOCS.map((doc, i) => (
              <li key={doc.file} className="ab-doc">
                <span className="ab-doc-n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="ab-doc-body">
                  <a
                    href={docHref(doc.file)}
                    target="_blank"
                    rel="noreferrer"
                    className="ab-doc-title"
                  >
                    <FileText size={16} aria-hidden="true" />
                    {doc.title}
                  </a>
                  <p className="ab-text">{doc.text}</p>
                </div>
                <a
                  href={docHref(doc.file)}
                  download={doc.file}
                  className="btn ab-doc-dl"
                  aria-label={`Scarica ${doc.title} (PDF)`}
                >
                  <Download size={15} aria-hidden="true" />
                  <span>PDF</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className="ab-section" aria-labelledby="ab-roles">
          <h2 id="ab-roles" className="ab-h2">
            Ruoli
          </h2>
          <dl className="ab-list">
            {ROLES.map((role) => (
              <div key={role.name} className="ab-row">
                <dt className="ab-h3">{role.name}</dt>
                <dd className="ab-text">{role.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="ab-section" aria-labelledby="ab-stack">
          <h2 id="ab-stack" className="ab-h2">
            Tecnologie
          </h2>
          <dl className="ab-list">
            {STACK.map((group) => (
              <div key={group.area} className="ab-row">
                <dt className="ab-h3">{group.area}</dt>
                <dd className="ab-tags">
                  {group.items.map((item) => (
                    <span key={item} className="ab-tag">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="ab-section ab-author" aria-labelledby="ab-author">
          <h2 id="ab-author" className="ab-h2">
            Autori
          </h2>
          <div className="ab-author-row">
            <p className="ab-text">Matteo Bini · Università di Parma (mat. 371617)</p>
            <a href="https://matteobini.me" target="_blank" rel="noreferrer" className="btn lp-bar-btn">
              matteobini.me
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="ab-author-row">
            <p className="ab-text">Andrea Vaccaro · Università di Parma (mat. 371549)</p>
          </div>
        </section>
      </main>

      <footer className="lp-foot">
        <span>ChainCheck118</span>
        <span>Progetto d'esame · Tecnologie Internet</span>
      </footer>
    </div>
  );
}
