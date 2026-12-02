import type { ReactNode } from 'react';
import { ArrowUpRight, Facebook, MapPin } from 'lucide-react';
import { Brand, official, SiteHeader } from './site-navigation';

export function Spark({ className = '' }: { className?: string }) {
  return <svg className={className} aria-hidden="true" viewBox="0 0 40 40" fill="none"><path d="M20 0v40M0 20h40M5.86 5.86l28.28 28.28m0-28.28L5.86 34.14" stroke="currentColor" strokeWidth="2.8"/></svg>;
}

const explore = [['Le réseau', '/qui-sommes-nous/'], ['Nos actions', '/actions/'], ['Actualités', '/actualites/'], ['Agir avec nous', '/agir-avec-nous/'], ['Ressources', '/ressources/']];

export function SiteLayout({children}: {children: ReactNode}) {
  return <div id="accueil">
    <a className="skip" href="#contenu">Aller au contenu</a>
    <SiteHeader />

    {children}
    <footer className="footer">
      <div className="shell"><div className="footer-grid">
        <div><Brand/><p>Organisation de la Société Civile d’Antsirabe Pour l’Enfance</p><span className="location"><MapPin size={16}/> Antsirabe, Madagascar</span></div>
        <div><h2>Explorer</h2>{explore.map(([label, url]) => <a key={url} href={url}>{label}</a>)}</div>
        <div><h2>Nous contacter</h2><a href="/contact/">Contacter l’OSCAPE</a><a href="https://www.facebook.com/ReseauOscape/"><Facebook size={16}/> Facebook</a><a href="/rapports-dactivites-de-loscape/">Rapports d’activité</a><a href="/formations-et-fiches-techniques/">Formations et fiches techniques</a></div>
      </div><div className="footer-end"><span>OSCAPE · Réseau pour l’enfance</span><a href={official}>Site officiel <ArrowUpRight size={15}/></a></div></div>
    </footer>
  </div>;
}
