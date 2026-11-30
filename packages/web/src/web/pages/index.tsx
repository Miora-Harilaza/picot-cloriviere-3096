import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Heart, HeartPulse, MapPin, Megaphone, Trophy } from 'lucide-react';

import { Spark } from '../components/site-layout';
const photos = [
  { src: 'hero', alt: 'Trois enfants souriants, bras dessus bras dessous à Antsirabe', caption: 'Grandir ensemble', pos: '48% 48%' },
  { src: 'ensemble', alt: 'Groupe d’enfants lors d’une activité en plein air', caption: 'La force du collectif', pos: '50% 49%' },
  { src: 'sport', alt: 'Activité sportive et récréative à Antsirabe', caption: 'Le sport pour tous', pos: '48% 52%' },
];
const actions = [
  { icon: HeartPulse, title: 'Santé', description: 'Sensibiliser et accompagner les enfants et leurs familles sur les questions de santé.', url: '/actions/commission-sante/', color: 'peach' },
  { icon: Trophy, title: 'Sports et loisirs', description: 'Créer des moments de partage et d’épanouissement par le sport, le jeu et les loisirs.', url: '/actions/commission-sports-loisirs/', color: 'honey' },
  { icon: BookOpen, title: 'Renforcement des capacités', description: 'Former les équipes des associations membres et leur permettre de partager leurs savoir-faire.', url: '/actions/commission-renforcement-capacites/', color: 'sage' },
  { icon: Megaphone, title: 'Communication et plaidoyer', description: 'Défendre les droits de l’enfant et relayer les besoins des associations auprès du public et des autorités.', url: '/commission-communication-plaidoyer/', color: 'rose' },
];
const news = [
  { date: '25 novembre 2020', iso: '2020-11-25', title: 'L’OSCAPE lutte contre les violences basées sur le genre', src: 'genre', description: 'Avec ECPAT-France Madagascar, le réseau mobilise la population contre les violences basées sur le genre.', url: '/2020/11/25/oscape-contre-les-violences-basees-sur-le-genre/' },
  { date: '19 octobre 2020', iso: '2020-10-19', title: 'Formation à la santé reproductive des adolescents', src: 'sante', description: 'Les associations membres se retrouvent pour apprendre et échanger autour de la santé des adolescents.', url: '/2020/10/19/formation-sante-reproductive-des-adolescents/' },
  { date: '15 avril 2020', iso: '2020-04-15', title: 'À la rencontre de l’association Zazakely', src: 'zazakely', description: 'Dans le quartier de Mahazina, Zazakely agit pour la scolarisation des enfants.', url: '/2020/04/15/focus-asso-zazakely/' },
];

export default function Index() {
  const [slide, setSlide] = useState(0);
  const photo = photos[slide];
  const changePhoto = (n: number) => setSlide((v) => (v + n + photos.length) % photos.length);
  return (
      <main id="contenu">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow hero-label"><MapPin size={15} strokeWidth={2.5}/> Antsirabe, Madagascar</div>
            <h1 id="hero-title">Agir ensemble<br/>pour l’enfance<span>.</span></h1>
            <p>L’OSCAPE réunit les associations d’Antsirabe qui accompagnent les enfants en situation de vulnérabilité.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <a className="button dark-button" href="#actions">Découvrir nos actions <ArrowUpRight size={18}/></a>
              <a className="text-button" href="#reseau">Notre réseau <ArrowDown size={15}/></a>
            </div>
          </div>
          <figure className="hero-photo" aria-label="Le réseau OSCAPE en images">
            <img key={photo.src} className="hero-image" src={`/images/${photo.src}.webp`} alt={photo.alt} style={{objectPosition: photo.pos}} fetchPriority={slide === 0 ? 'high' : 'auto'} />
            <div className="image-tone" aria-hidden="true" />
            <Spark className="hero-spark" />
            <div className="photo-bottom">
              <figcaption aria-live="polite"><span>0{slide + 1} / 0{photos.length}</span>{photo.caption}</figcaption>
              <div className="photo-controls flex gap-2">
                <button type="button" aria-label="Photo précédente" onClick={() => changePhoto(-1)}><ArrowLeft size={19}/></button>
                <button type="button" aria-label="Photo suivante" onClick={() => changePhoto(1)}><ArrowRight size={19}/></button>
              </div>
            </div>
          </figure>
        </section>
        <div className="mission-band" aria-label="Connecter, informer, former et protéger">
          <div className="shell flex items-center justify-between">
            <span>Connecter</span><Spark/><span>Informer</span><Spark/><span>Former</span><Spark/><span>Protéger</span>
          </div>
        </div>

        <section id="reseau" className="section shell network">
          <div className="network-copy">
            <div className="eyebrow kicker"><Spark/> 01 / Le réseau OSCAPE</div>
            <h2>Un réseau local<br/>pour l’enfance<span>.</span></h2>
            <p>Actif depuis 2009 et fondé en 2011, l’OSCAPE rassemble des organisations de la société civile à Antsirabe. Le réseau les aide à partager leurs expériences, à se former et à défendre ensemble les droits des enfants.</p>
            <a className="inline-link" href="/qui-sommes-nous/membres/">Rencontrer les associations membres <ArrowUpRight size={19}/></a>
          </div>
          <div className="network-data">
            <div className="data-top"><span>Le réseau en chiffres</span><Spark/></div>
            <div className="stat-grid"><div><strong>30</strong><span>structures membres</span></div><div><strong>15 000</strong><span>enfants bénéficiaires</span></div></div>
            <p>Chiffres publiés par l’OSCAPE sur son site officiel.</p>
          </div>
        </section>

        <section id="actions" className="section actions-section">
          <div className="shell">
            <div className="eyebrow kicker"><Spark/> 02 / Sur le terrain</div>
            <div className="section-heading"><h2>Nos actions<span>.</span></h2><p>Quatre commissions pour mieux accompagner les enfants et les associations qui travaillent à leurs côtés.</p></div>
            <div className="actions-grid">
              {actions.map(({icon: Icon, title, description, url, color}, i) => <a className={`action-card ${color}`} key={title} href={url}>
                <div className="action-top"><Icon size={29} strokeWidth={1.75}/><span>0{i+1}</span></div><h3>{title}</h3><p>{description}</p><span className="card-arrow"><ArrowUpRight size={20}/></span>
              </a>)}
            </div>
          </div>
        </section>

        <section id="actualites" className="section shell">
          <div className="eyebrow kicker"><Spark/> 03 / La vie du réseau</div>
          <div className="section-heading"><h2>Actualités<span>.</span></h2><a className="button outline-button" href="/actualites/">Toutes les actualités <ArrowUpRight size={18}/></a></div>
          <div className="news-grid">
            {news.map(({date, iso, title, src, description, url}) => <article key={url}><a className="news-card" href={url}>
              <div className="news-photo"><img loading="lazy" src={`/images/${src}.webp`} alt=""/></div><time dateTime={iso}>{date}</time><h3>{title}</h3><p>{description}</p><span className="inline-link">Lire l’article <ArrowUpRight size={17}/></span>
            </a></article>)}
          </div>
        </section>

        <section id="agir" className="engage">
          <div className="shell engage-inner"><Spark className="engage-spark"/><div className="eyebrow kicker"><Spark/> 04 / S’engager</div><h2>Agir avec nous<span>.</span></h2><p>Vous pouvez soutenir le réseau par un don, devenir bénévole ou, si vous représentez une association, rejoindre l’OSCAPE.</p><div className="flex flex-wrap items-center gap-3"><a className="button dark-button" href="/faire-un-don/"><Heart size={17}/> Faire un don <ArrowUpRight size={17}/></a><a className="button outline-button" href="/benevolat/">Devenir bénévole <ArrowUpRight size={17}/></a><a className="button outline-button" href="/qui-sommes-nous/adherer/">Adhérer au réseau <ArrowUpRight size={17}/></a></div></div>
        </section>
      </main>
  );
}
