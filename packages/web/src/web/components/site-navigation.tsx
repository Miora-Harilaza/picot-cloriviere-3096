import { Fragment, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Heart, Menu, X } from 'lucide-react';

export const official = 'https://www.oscape.org';

export const navigation = [
  { id: 'reseau', label: 'Le réseau', links: [
    ['Présentation du réseau', '/qui-sommes-nous/'], ['Historique', '/qui-sommes-nous/historique/'], ['Objectifs et missions', '/qui-sommes-nous/objectifs-et-missions/'], ['Associations membres', '/qui-sommes-nous/membres/'], ['L’équipe', '/qui-sommes-nous/lequipe/'], ['Charte commune', '/charte-commune/'],
  ] },
  { id: 'actions', label: 'Nos actions', links: [
    ['Découvrir nos actions', '/actions/'], ['Coordination', '/actions/coordination/'], ['Santé', '/actions/commission-sante/'], ['Sports et loisirs', '/actions/commission-sports-loisirs/'], ['Renforcement des capacités', '/actions/commission-renforcement-capacites/'], ['Communication et plaidoyer', '/commission-communication-plaidoyer/'], ['La Maison des associations', '/la-maison-des-associations/'],
  ] },
  { id: 'agir', label: 'Agir avec nous', links: [
    ['Les façons de s’engager', '/agir-avec-nous/'], ['Pourquoi agir ?', '/pourquoi-agir/'], ['Adhérer à l’OSCAPE', '/qui-sommes-nous/adherer/'], ['Bénévolat, stage et volontariat', '/benevolat/'], ['Nous soutenir', '/nous-soutenir/'],
  ] },
  { id: 'ressources', label: 'Ressources', links: [
    ['Toutes les ressources', '/ressources/'],
    ['Publications', '/sinformer/'], ['Formations et fiches techniques', '/formations-et-fiches-techniques/'], ['Rapports d’activité', '/rapports-dactivites-de-loscape/'], ['Vidéos', '/videotheque/'],
  ] },
];

export function Brand({ onClick }: { onClick?: () => void }) {
  return <a className="brand" href="/" aria-label="OSCAPE – Accueil" onClick={onClick}><img src="/images/logo.webp" alt="" width="41" height="41"/><span><b>OSCAPE<span className="brand-dot">.</span></b><small>LE RÉSEAU POUR L’ENFANCE</small></span></a>;
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const activeTrigger = useRef<HTMLButtonElement | null>(null);

  function closeNavigation() {
    setOpenGroup(null);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!openGroup && !menuOpen) return;
    function onPointer(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) closeNavigation();
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      if (openGroup) {
        setOpenGroup(null);
        activeTrigger.current?.focus();
      } else if (menuOpen) {
        setMenuOpen(false);
        toggle.current?.focus();
      }
    }
    const desktop = window.matchMedia('(min-width: 1101px)');
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', closeNavigation);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', closeNavigation);
    };
  }, [openGroup, menuOpen]);

  return (
    <header ref={header} className="header">
      <div className="shell header-inner flex items-center justify-between">
        <Brand onClick={closeNavigation} />
        <button ref={toggle} type="button" className="menu-toggle" aria-controls="navigation" aria-expanded={menuOpen} aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => {
          if (menuOpen) closeNavigation(); else setMenuOpen(true);
        }}>{menuOpen ? <X aria-hidden="true"/> : <Menu aria-hidden="true"/>}</button>
        <nav id="navigation" aria-label="Navigation principale" className={`navigation ${menuOpen ? 'is-open' : ''}`}>
          {navigation.map(({id, label, links}) => (
            <Fragment key={id}>
              {id === 'agir' && <a className="nav-link" href="/actualites/" onClick={closeNavigation}>Actualités</a>}
              <div className="nav-group">
              <button type="button" className="nav-link nav-trigger" aria-expanded={openGroup === id} aria-controls={`nav-${id}`} onClick={(event) => {
                activeTrigger.current = event.currentTarget;
                setOpenGroup(openGroup === id ? null : id);
              }}>{label}<ChevronDown size={14} aria-hidden="true" /></button>
              <ul className="nav-panel" id={`nav-${id}`} hidden={openGroup !== id}>
                {links.map(([text, path]) => {
                  return <li key={path}><a href={path} onClick={closeNavigation}>{text}<ArrowRight size={15} aria-hidden="true" /></a></li>;
                })}
              </ul>
              </div>
            </Fragment>
          ))}
          <a className="nav-link" href="/contact/" onClick={closeNavigation}>Contact</a>
          <a className="button dark-button mobile-donate" href="/faire-un-don/" onClick={closeNavigation}><Heart size={16} aria-hidden="true"/> Faire un don</a>
        </nav>
        <a className="button dark-button header-donate" href="/faire-un-don/" onClick={closeNavigation}><Heart size={16} aria-hidden="true"/> Faire un don</a>

      </div>
    </header>
  );
}
