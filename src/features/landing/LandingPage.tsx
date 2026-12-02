import { ArrowRight, ClipboardCheck, LinkIcon, Radio, ShieldCheck } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { LoadingScreen } from '@/components/feedback';
import { PATHS, homePathFor } from '@/components/layout';
import { useAuth } from '@/features/auth';

/** Blocchi illustrativi: rappresentano la catena, non dati reali. */
const CHAIN = [
  { n: '1042', label: 'Checklist equipaggio', meta: 'MSB-07 · turno mattino', hash: '0x9f3a…c41e' },
  { n: '1043', label: 'Ispezione mezzo', meta: 'MSA-02 · conforme', hash: '0x2b71…08d9' },
  { n: '1044', label: 'Segnalazione chiusa', meta: 'MSB-11 · ossigeno', hash: '0xe5c0…7a32' },
] as const;

const ROLES = [
  { icon: ClipboardCheck, label: 'Soccorritori' },
  { icon: ShieldCheck, label: 'Ispettori' },
  { icon: Radio, label: 'Centrale operativa' },
] as const;

const REPOS = [
  { href: 'https://github.com/MatteoBini/ChainCheck118-frontend', label: 'Repo frontend' },
  { href: 'https://github.com/MatteoBini/ChainCheck118-backend', label: 'Repo backend' },
] as const;

/** Logo GitHub (lucide-react non include più le icone dei marchi). */
function GitHubMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

export function LandingPage() {
  const { status, user } = useAuth();

  if (status === 'loading') return <LoadingScreen label="Verifica della sessione…" />;
  if (user) return <Navigate to={homePathFor(user.role)} replace />;

  return (
    <div className="lp">
      <header className="lp-bar">
        <div className="sb-brand lp-brand">
          <span className="sb-brand-mark" aria-hidden="true">
            <LinkIcon size={16} strokeWidth={2} />
          </span>
          <span>
            ChainCheck<span className="sb-brand-sub">118</span>
          </span>
        </div>
        <Link to={PATHS.login} className="btn lp-bar-btn">
          Accedi alla piattaforma
        </Link>
      </header>

      <main className="lp-hero">
        <div className="lp-copy">
          <p className="lp-eyebrow">Emergenza sanitaria 118</p>
          <h1 className="lp-title">
            Ogni controllo del mezzo,
            <br />
            <span className="lp-title-acc">certificato e verificabile.</span>
          </h1>
          <p className="lp-lead">
            Checklist di equipaggio, ispezioni e segnalazioni registrate su blockchain: un
            registro che nessuno può alterare dopo la firma.
          </p>
          <div className="lp-actions">
            <Link to={PATHS.about} className="btn btn-p lp-cta">
              Informazioni sul progetto
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            {REPOS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn lp-repo"
              >
                <GitHubMark />
                {label}
              </a>
            ))}
          </div>
          <ul className="lp-roles" aria-label="Pensato per">
            {ROLES.map(({ icon: Icon, label }) => (
              <li key={label}>
                <Icon size={15} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <ol className="lp-chain" aria-hidden="true">
          {CHAIN.map((block) => (
            <li key={block.n} className="lp-block">
              <div className="lp-block-head">
                <span className="lp-block-n">#{block.n}</span>
                <span className="lp-block-ok">
                  <ShieldCheck size={13} />
                  Certificato
                </span>
              </div>
              <p className="lp-block-label">{block.label}</p>
              <p className="lp-block-meta">{block.meta}</p>
              <p className="lp-block-hash">{block.hash}</p>
            </li>
          ))}
        </ol>
      </main>

      <footer className="lp-foot">
        <span>ChainCheck118</span>
        <span>Accesso riservato al personale autorizzato</span>
      </footer>
    </div>
  );
}
