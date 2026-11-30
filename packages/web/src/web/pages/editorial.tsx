import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, ChevronRight, FileText, Heart, Mail, MapPin, Phone, Search, Users } from 'lucide-react';
import { Spark } from '../components/site-layout';
import { navigation, official } from '../components/site-navigation';
import { aliases, articles, byPath, categories, documents, formatDate, normalize } from '../lib/editorial';
import type { RecordEntry } from '../lib/editorial';

const hubs = [
  { id:'reseau', path:'/qui-sommes-nous/', title:'Le réseau OSCAPE', intro:'Depuis 2009, les associations d’Antsirabe unissent leurs forces pour mieux accompagner les enfants en situation de vulnérabilité.', icon:Users },
  { id:'actions', path:'/actions/', title:'Nos actions', intro:'Quatre commissions, une équipe de coordination et un lieu de rencontre pour les associations d’Antsirabe.', icon:Heart },
  { id:'agir', path:'/agir-avec-nous/', title:'Agir avec nous', intro:'Rejoindre le réseau, mettre ses compétences au service des associations ou soutenir leurs actions : découvrez comment participer.', icon:Heart },
  { id:'ressources', path:'/ressources/', title:'Ressources', intro:'Consultez les publications, les fiches techniques, les rapports d’activité et les vidéos du réseau.', icon:BookOpen },
];
const localTitles: Record<string, string> = {
  '/qui-sommes-nous/membres/':'Les associations membres',
  '/qui-sommes-nous/lequipe/':'L’équipe de l’OSCAPE',
  '/rapports-dactivites-de-loscape/':'Rapports d’activité',
  '/benevolat/':'Bénévolat, stage et volontariat',
};
const extraLinks: Record<string, string> = {
  '/qui-sommes-nous/historique/historique-activites/':'reseau', '/faire-un-don/':'agir',
};
const years = [...new Set(articles.map(({date}) => date.slice(0,4)))];
const usedCategories = [...new Set(articles.flatMap((item) => item.categories))].sort((a,b) => categories[a].localeCompare(categories[b], 'fr'));
const pageSize = 12;

function Breadcrumb({title, parent}: {title:string; parent?:{title:string; path:string}}) {
  return <nav className="breadcrumbs" aria-label="Fil d’Ariane"><a href="/">Accueil</a><ChevronRight size={14} aria-hidden="true"/>{parent && <><a href={parent.path}>{parent.title}</a><ChevronRight size={14} aria-hidden="true"/></>}<span aria-current="page">{title}</span></nav>;
}

function PageHero({title, eyebrow, parent, children, compact}: { title:string; eyebrow:string; parent?:{title:string; path:string}; children?:ReactNode; compact?:boolean }) {
  useEffect(() => { document.title = `${title} — OSCAPE`; }, [title]);
  return <header className={`interior-hero ${compact ? 'article-hero' : ''}`}>
    <div className="shell interior-head"><Breadcrumb title={title} parent={parent}/><div className="eyebrow kicker"><Spark/>{eyebrow}</div><h1>{title}</h1>{children}<Spark className="interior-spark"/></div>
  </header>;
}

function TopicLinks({ids}: {ids:string[]}) {
  return <>{ids.map(id => <a className="topic-link" href={`/actualites/?categorie=${encodeURIComponent(id)}`} key={id}>{categories[id]}</a>)}</>;
}

function Archive() {
  const params = new URLSearchParams(window.location.search);
  const q = (params.get('q') || '').trim();
  const year = params.get('annee') || '';
  const topic = params.get('categorie') || '';
  const [index, setIndex] = useState<Record<string,string> | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!q) return;
    let active = true;
    import('../content/search.json').then(x => { if(active) setIndex(x.default); }, () => { if(active) setFailed(true); });
    return () => { active = false; };
  }, [q]);
  const terms = normalize(q).split(/\s+/).filter(Boolean);
  const pending = Boolean(q && !index && !failed);
  const result = articles.filter((post) => (!year || post.date.startsWith(year)) && (!topic || post.categories.includes(topic)) && (!terms.length || terms.every((term) => (index?.[post.key] ?? normalize(`${post.title} ${post.excerpt}`)).includes(term))));
  const pages = Math.max(1, Math.ceil(result.length / pageSize));
  const current = Math.max(1, Math.min(pages, Number.parseInt(params.get('page') || '1',10) || 1));
  function url(page:number) {
    const p = new URLSearchParams();
    if (q) p.set('q',q);
    if (year) p.set('annee',year);
    if (topic) p.set('categorie', topic);
    if (page>1) p.set('page',String(page));
    return `/actualites/${p.size?'?'+p.toString():''}#resultats`;
  }
  useEffect(() => { if(!pending && window.location.hash === '#resultats') document.querySelector('#resultats')?.scrollIntoView({behavior:'instant'}); }, [pending]);
  return <main id="contenu">
    <PageHero title="Actualités et archives" eyebrow="La vie du réseau"><p>Retrouvez les {articles.length} articles publiés sur le site de l’OSCAPE, de {years.at(-1)} à {years[0]}.</p></PageHero>
    <section className="shell editorial-area" aria-label="Catalogue des actualités">
      <form action="/actualites/" method="get" className="archive-form">
        <label>Rechercher un article<input name="q" type="search" defaultValue={q} placeholder="Ex. sport, formation, Zazakely"/></label>
        <label>Année<select name="annee" defaultValue={year}><option value="">Toutes les années</option>{years.map(y=><option key={y} value={y}>{y}</option>)}</select></label>
        <label>Catégorie<select name="categorie" defaultValue={topic}><option value="">Toutes les catégories</option>{usedCategories.map(t=><option key={t} value={t}>{categories[t]}</option>)}</select></label>
        <button type="submit" className="button dark-button"><Search size={17}/>{' '}Rechercher</button>
      </form>
      <div id="resultats" className="results-line flex flex-wrap items-center justify-between gap-3"><p role="status">{pending ? 'Recherche dans les archives…' : `${result.length} article${result.length===1?'':'s'}${q ? ` pour « ${q} »` : ''}`}</p>{(year || topic || q) && <a className="inline-link" href="/actualites/">Effacer les filtres</a>}</div>
      {failed && <p className="archive-empty">La recherche dans le texte intégral est indisponible. Les titres et résumés restent consultables.</p>}
      {!pending && (result.length ? <div className="archive-grid">
        {result.slice((current-1)*pageSize,current*pageSize).map(item => <article className="archive-card" key={item.key}>
          <a href={item.path} aria-label={item.title} className="archive-photo" tabIndex={-1}>{item.cover ? <img alt="" loading="lazy" src={item.cover} onError={(e)=>{e.currentTarget.hidden=true;}}/> : null}<Spark/></a>
          <div className="archive-card-copy"><time dateTime={item.date}>{formatDate(item.date)}</time><h2><a href={item.path}>{item.title}</a></h2><p>{item.excerpt}</p><a className="inline-link" href={item.path}>Lire l’article <ArrowRight size={16}/></a></div>
        </article>)}
      </div> : <p className="archive-empty">Aucun article ne correspond à ces critères. Essayez un autre mot-clé ou effacez les filtres.</p>)}
      {!pending && pages>1 && <nav className="archive-pages" aria-label="Pagination des archives">
        {current>1 && <a href={url(current-1)} aria-label="Page précédente"><ArrowLeft size={17}/></a>}
        {Array.from({length:pages},(_,i)=><a key={i} href={url(i+1)} aria-current={current===i+1?'page':undefined} aria-label={`Page ${i+1}`}>{i+1}</a>)}
        {current<pages && <a href={url(current+1)} aria-label="Page suivante"><ArrowRight size={17}/></a>}
      </nav>}
    </section>
  </main>;
}

function Hub({hub}: {hub:(typeof hubs)[number]}) {
  const Icon = hub.icon;
  const links = navigation.find(g => g.id===hub.id)?.links.slice(1) ?? [];
  const extra = hub.id==='agir' ? [['Faire un don','/faire-un-don/'],['Contact','/contact/']] : hub.id==='reseau' ? [['Historique des formations et activités','/qui-sommes-nous/historique/historique-activites/']] : [];
  return <main id="contenu"><PageHero title={hub.title} eyebrow="Découvrir l’OSCAPE"><p>{hub.intro}</p></PageHero>
    <section className="shell editorial-area" aria-label={`Pages : ${hub.title}`}>
      {hub.id==='reseau' && <div className="hub-facts"><p><strong>2011</strong><span>Année de création de l’OSCAPE</span></p><p><strong>30</strong><span>Structures membres</span></p><p><strong>15 000</strong><span>Enfants bénéficiaires</span></p><small>Chiffres publiés par le réseau sur oscape.org.</small></div>}
      <div className="hub-grid">{[...links,...extra].map(([label, path],i) => <a className="hub-card" href={path} key={path}><div><Icon size={23} aria-hidden="true"/><span>0{i+1}</span></div><h2>{label}</h2><ArrowRight size={20} aria-hidden="true" className="hub-arrow"/></a>)}</div>
    </section></main>;
}

function ContactCard() {
  return <section className="official-card" aria-label="Coordonnées et formulaire"><h2>Écrire à l’OSCAPE</h2><div className="contact-link-row"><a href="mailto:coordination@oscape.org"><Mail size={18}/> coordination@oscape.org</a><a href="tel:+261348166259"><Phone size={17}/> (+261) 34 81 662 59</a></div><a className="button dark-button" href={`${official}/contact/`}>Ouvrir le formulaire officiel <ArrowUpRight size={17}/></a></section>;
}
function DonateCard() {
  return <section className="official-card" aria-label="Don en ligne"><h2>Faire un don en ligne</h2><p>Le paiement se fait sur la page officielle de l’OSCAPE via HelloAsso. Aucun paiement n’est collecté sur cette vitrine.</p><a className="button dark-button" href={`${official}/faire-un-don/`}><Heart size={17}/> Ouvrir la page officielle de don <ArrowUpRight size={17}/></a></section>;
}

function ReadingPage({entry}: {entry:RecordEntry}) {
  const [body,setBody] = useState<{html:string;coverOriginal:string} | null>(null);
  const [failed,setFailed] = useState(false);
  const isArticle=Boolean(entry.date);
  const title=localTitles[entry.path] ?? entry.title;
  const group=navigation.find(g => g.links.some(([,path])=>path===entry.path) || g.id===extraLinks[entry.path]);
  const section=hubs.find(h => h.id===group?.id);
  const parent=isArticle ? {title:'Actualités', path:'/actualites/'} : section;
  const contact=entry.path==='/contact/';
  const donation=entry.path==='/faire-un-don/';
  useEffect(()=>{
    let active=true;
    const load = documents[`../content/documents/${entry.key}.json`];
    if(!load) {setFailed(true);return;}
    load().then(module => {if(active) setBody(module.default);},()=>{if(active) setFailed(true);});
    return ()=>{active=false;};
  },[entry.key]);
  const siblings = section ? group?.links.filter(([,path])=>path!==entry.path) : null;
  const related = isArticle ? articles.filter(post => post.key!==entry.key && post.categories.some(topic=>entry.categories.includes(topic))).slice(0,3) : [];
  return <main id="contenu"><PageHero title={title} eyebrow={isArticle?'Article du réseau':section?.title??'Le réseau OSCAPE'} parent={parent} compact={isArticle}>
    {isArticle && <div className="article-meta"><time dateTime={entry.date}>{formatDate(entry.date)}</time><TopicLinks ids={entry.categories}/></div>}
  </PageHero><div className="shell editorial-area editorial-grid">
    <article className="reading-card min-w-0">
      {contact && <ContactCard/>}{donation && <DonateCard/>}
      {!failed && !body && <p className="reading-loading" role="status">Chargement du contenu…</p>}
      {failed && <p>Le contenu n’a pas pu être chargé. <a className="inline-link" href={entry.source}>Consulter la page officielle <ArrowUpRight size={16}/></a></p>}
      {body && <>
        {isArticle && entry.cover && body.coverOriginal && !body.html.includes(body.coverOriginal) && <img className="reading-cover" src={entry.cover} alt="" onError={e=>{e.currentTarget.hidden=true;}}/>}
        <div className="prose-oscape" onErrorCapture={event => { if (event.target instanceof HTMLImageElement) event.target.hidden = true; }} dangerouslySetInnerHTML={{__html:body.html}}/>
      </>}
      {isArticle && <a className="inline-link reading-back" href="/actualites/"><ArrowLeft size={17}/> Retour aux archives</a>}
    </article>
    <aside className="reading-aside" aria-label="Liens complémentaires">
      {siblings?.length ? <div className="reading-side-card"><div className="eyebrow kicker"><Spark/> Dans cette rubrique</div><ul>{siblings.map(([name,path])=><li key={path}><a href={path}>{name}<ArrowRight size={15}/></a></li>)}</ul></div> : null}
      {related.length ? <div className="reading-side-card"><div className="eyebrow kicker"><Spark/> À lire aussi</div><ul>{related.map(post=><li key={post.key}><a href={post.path}>{post.title}<ArrowRight size={15}/></a></li>)}</ul></div> : null}
      {contact && <div className="reading-side-card"><div className="eyebrow kicker"><MapPin size={16}/> Antsirabe</div><p>Lot 0310 A 28 Ampatana<br/>Antsirabe 110, Madagascar</p></div>}
      <div className="reading-side-card source-card"><div className="eyebrow kicker"><FileText size={15}/> Source</div><a className="inline-link" href={entry.source}>Consulter sur oscape.org <ArrowUpRight size={16}/></a></div>
    </aside>
  </div></main>;
}

function NotFound() {
  return <main id="contenu"><PageHero title="Page introuvable" eyebrow="Erreur 404"><p>Cette adresse ne correspond à aucune page de la vitrine.</p></PageHero><div className="shell editorial-area"><a className="button dark-button" href="/"><ArrowLeft size={17}/> Retour à l’accueil</a></div></main>;
}

export default function EditorialRouter() {
  const [location] = useLocation();
  const normalized = '/'+location.replace(/^\/+|\/+$/g,'')+'/';
  const path = Object.hasOwn(aliases,normalized) ? aliases[normalized] : normalized;
  if (path==='/actualites/') return <Archive/>;
  const hub=hubs.find(h=>h.path===path);
  if(hub) return <Hub hub={hub}/>;
  const entry = byPath.get(path);
  return entry ? <ReadingPage key={entry.key} entry={entry}/> : <NotFound/>;
}
