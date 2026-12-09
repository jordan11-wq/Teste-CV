import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Download,
  Facebook,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const PROFILE_DATA = {
  fullName: 'Jordan Fabrice Nomasso Fouohon',
  firstLineName: 'Jordan Fabrice',
  secondLineName: 'Nomasso Fouohon',
  shortSignature: 'JF. NOMASSO',
  initials: 'JF',
  title: 'Marketing Digital, Communication & Création de Contenu',
  subtitleTag: 'Rédaction Média • Création Visuelle • Action Commerciale • Solutions IA',
  photoUrl: '', // Remplacer par "/photo-profil.jpg" pour afficher une vraie photo
  cvPdfUrl: '/CV-Jordan-Fabrice-Nomasso-Fouohon.pdf',
  heroAmbianceImage:
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80',
  stats: [
    { value: '3+ ans', label: "d'expérience" },
    { value: '400+', label: 'publications & projets' },
    { value: 'Abidjan', label: "Côte d'Ivoire" },
  ],
  about: {
    lead: "Professionnel polyvalent à la croisée du marketing digital, de la communication éditoriale et de l'action commerciale, je conçois des stratégies de contenu qui transforment la visibilité numérique en impact concret.",
    body: "Fort d'une expérience terrain mêlant gestion de médias à forte audience, création graphique en studio, assistance de direction et représentation du personnel, j'allie sens de l'image, plume éditoriale et rigueur organisationnelle. J'intègre aujourd'hui les outils d'Intelligence Artificielle à mes méthodes de production pour démultiplier la qualité, la réactivité et la portée des marques que j'accompagne.",
    metrics: [
      {
        figure: '+20K',
        caption: 'Abonnés fédérés sur Facebook pour La Tribune Ivoirienne (départ autour de 1K–2K)',
      },
      {
        figure: '795K+',
        caption: 'Portée enregistrée sur période clé avec plus de 104 700 interactions engagées',
      },
      {
        figure: '155K+',
        caption: 'Vues atteintes sur une publication virale phare (+13 200 mentions J’aime)',
      },
    ],
  },
  experiences: [
    {
      period: 'Juillet 2024 — Présent',
      role: 'Délégué du Personnel & Référent Terrain',
      company: 'TECTRA CI — Abidjan',
      description:
        "Élu représentant des collaborateurs après la conception complète d'une campagne interne structurée (programme, affiches, discours et notes officielles). Défense active de la sécurité/EPI, de l'hygiène, de l'organisation du travail et de la protection sociale, avec comptes rendus écrits réguliers auprès de la direction.",
      highlights: ['Dialogue social & négociation', 'Communication interne', 'Coordination multi-sites'],
    },
    {
      period: 'Novembre 2023 — Mars 2026',
      role: 'Assistant de Direction & Community Manager',
      company: 'AB Communication — Abidjan',
      description:
        "Pilotage de l'assistance administrative et organisationnelle de la direction tout en orchestrant la présence digitale de l'agence. Création et planification de contenus visuels, suivi de la rédaction média et publicitaire, participation à la stratégie de communication et réflexion sur l'architecture d'un portail web média.",
      highlights: ['Assistance de direction', 'Stratégie social media', 'Coordination éditoriale & pub'],
    },
    {
      period: '2023 — 2026',
      role: 'Développement Éditorial & Croissance Numérique',
      company: 'La Tribune Ivoirienne — Média Digital',
      description:
        "Animation quotidienne et accélération éditoriale de la page Facebook du média avec plus de 400 publications réalisées. Développement de la communauté d'environ 1 500 abonnés initiaux jusqu'à plus de 20 000 abonnés, soutenu par des contenus à forte viralité (pics à 155 131 vues et 795 631 de portée relevée).",
      highlights: ['+400 publications', 'Croissance ×10 de communauté', 'Analyse de portée & KPIs'],
    },
    {
      period: 'Juillet 2023 — Novembre 2023',
      role: 'Assistant Photographe & Infographe',
      company: 'Euro Photo — Le Plateau, Abidjan',
      description:
        "Immersion au sein d'un studio photographique professionnel au cœur du Plateau. Assistance lors des séances de prise de vue, maîtrise pratique de la retouche colorimétrique, traitement d'images haute définition et conception infographique de supports visuels imprimés et numériques.",
      highlights: ['Studio photo professionnel', 'Retouche & traitement image', 'Infographie & supports visuels'],
    },
  ],
  skills: [
    {
      name: 'Community Management & Social Media',
      shortLabel: 'SOCIAL',
      percentage: 95,
      detail: 'Animation de pages Facebook, croissance organique (+20K abonnés), modération et engagement communautaire.',
    },
    {
      name: 'Rédaction Média & Création de Contenu',
      shortLabel: 'CONTENU',
      percentage: 92,
      detail: 'Rédaction médiatique et publicitaire, storytelling, planification éditoriale (+400 contenus publiés).',
    },
    {
      name: 'Marketing Digital & Visibilité de Marque',
      shortLabel: 'DIGITAL',
      percentage: 90,
      detail: 'Campagnes publicitaires, positionnement de marque, analyse des performances et développement commercial.',
    },
    {
      name: 'Création Graphique, Photo & Visuels',
      shortLabel: 'VISUEL',
      percentage: 88,
      detail: 'Infographie, retouche photo studio, conception de visuels social media et supports de campagne.',
    },
    {
      name: 'Organisation, Leadership & Outils IA',
      shortLabel: 'IA & ORG',
      percentage: 87,
      detail: 'Assistance de direction, communication institutionnelle, comptes rendus exécutifs et workflows assistés par IA.',
    },
  ],
  skillPills: [
    'Community Management',
    'Stratégie Facebook',
    'Campagnes Publicitaires',
    'Rédaction Médiatique',
    'Infographie & Retouche',
    'Photographie Studio',
    'Intelligence Artificielle Générative',
    'Assistance Administrative',
    'Activités Commerciales',
    'Analyse de KPIs & Portée',
  ],
  education: [
    {
      year: '2024 — 2026',
      degree: 'Spécialisation Pratique en Marketing Digital, Médias Sociaux & IA Générative',
      institution: 'Perfectionnement Continu & Projets Médias Appliqués — Abidjan',
    },
    {
      year: '2023',
      degree: 'Formation Appliquée en Photographie Studio, Retouche & Infographie',
      institution: 'Studio Professionnel Euro Photo — Le Plateau, Abidjan',
    },
    {
      year: '2020 — 2023',
      degree: 'Formation Supérieure en Communication, Rédaction & Gestion Administrative',
      institution: "Parcours Académique & Professionnel — Côte d'Ivoire",
    },
  ],
  contacts: [
    {
      id: 'email',
      label: 'Email Professionnel',
      value: 'jordan.nomasso@contact-pro.ci',
      href: 'mailto:jordan.nomasso@contact-pro.ci?subject=Opportunit%C3%A9%20%E2%80%94%20Jordan%20Fabrice%20Nomasso%20Fouohon',
      icon: Mail,
    },
    {
      id: 'phone',
      label: 'Ligne Directe & WhatsApp',
      value: '+225 07 00 00 00 00',
      href: 'tel:+2250700000000',
      icon: Phone,
    },
    {
      id: 'linkedin',
      label: 'Profil LinkedIn',
      value: 'linkedin.com/in/jordan-nomasso-fouohon',
      href: 'https://www.linkedin.com',
      icon: Linkedin,
    },
    {
      id: 'facebook',
      label: 'Portfolio Médias & Facebook',
      value: 'Création de Contenu & Pages Médias',
      href: 'https://www.facebook.com',
      icon: Facebook,
    },
    {
      id: 'location',
      label: 'Localisation',
      value: "Le Plateau / Abidjan, Côte d'Ivoire",
      href: '#contact',
      icon: MapPin,
    },
  ],
};

function computeRadarCoordinates(skills, radius = 92, center = 140) {
  const total = skills.length;
  return skills.map((skill, idx) => {
    const angle = (Math.PI * 2 * idx) / total - Math.PI / 2;
    const ratio = skill.percentage / 100;
    const x = center + radius * ratio * Math.cos(angle);
    const y = center + radius * ratio * Math.sin(angle);
    const axisX = center + radius * Math.cos(angle);
    const axisY = center + radius * Math.sin(angle);
    const labelRadius = radius + 28;
    const labelX = center + labelRadius * Math.cos(angle);
    const labelY = center + labelRadius * Math.sin(angle);
    return {
      ...skill,
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
      axisX: Number(axisX.toFixed(2)),
      axisY: Number(axisY.toFixed(2)),
      labelX: Number(labelX.toFixed(2)),
      labelY: Number(labelY.toFixed(2)),
    };
  });
}

export default function App() {
  const appRef = useRef(null);
  const heroSentinelRef = useRef(null);
  const radarPolygonRef = useRef(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Navbar Morphing via IntersectionObserver
  useEffect(() => {
    const sentinel = heroSentinelRef.current;
    if (!sentinel) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsScrolled(!entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0.15,
      }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // GSAP Cinematic Lifecycle inside gsap.context()
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. HERO Stagger Fade-Up (0.12s delay per element)
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Subtle architectural background scale settle
      gsap.from('.hero-bg-media', {
        scale: 1.08,
        duration: 2.2,
        ease: 'power3.out',
      });

      // 2. À PROPOS — Manifesto Fade-Up & Vertical Coral Line Draw
      gsap.from('.about-line-divider', {
        scaleY: 0,
        transformOrigin: 'top center',
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#a-propos',
          start: 'top 78%',
        },
      });

      gsap.from('.about-text-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.95,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#a-propos',
          start: 'top 78%',
        },
      });

      gsap.from('.about-metric-card', {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.about-metrics-grid',
          start: 'top 85%',
        },
      });

      // 3. EXPÉRIENCE — Living Timeline Alternating Slide-In & One-Shot Dot Pulse
      gsap.from('.experience-header-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#experience',
          start: 'top 80%',
        },
      });

      const timelineItems = gsap.utils.toArray('.timeline-item-row');
      timelineItems.forEach((row, index) => {
        const card = row.querySelector('.timeline-card-anim');
        const dot = row.querySelector('.timeline-dot');
        const isLeftDesktop = index % 2 === 0;
        const isDesktop = window.matchMedia('(min-width: 768px)').matches;
        const offsetX = isDesktop ? (isLeftDesktop ? -64 : 64) : 36;

        if (card) {
          gsap.from(card, {
            x: offsetX,
            opacity: 0,
            duration: 1.0,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: row,
              start: 'top 82%',
              once: true,
              onEnter: () => {
                if (dot) {
                  dot.classList.add('dot-pulse-active');
                }
              },
            },
          });
        }
      });

      // 4. COMPÉTENCES — Dashboard Cards, Circular Gauges, Counters & SVG Radar
      gsap.from('.skills-header-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#competences',
          start: 'top 80%',
        },
      });

      gsap.from('.skill-bento-card', {
        y: 36,
        opacity: 0,
        duration: 0.95,
        stagger: 0.15,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.skills-bento-grid',
          start: 'top 80%',
        },
      });

      // Radar Axes One-by-One + Polygon Stroke Draw
      gsap.from('.radar-axis-line', {
        scale: 0,
        opacity: 0,
        transformOrigin: '140px 140px',
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.radar-card-trigger',
          start: 'top 82%',
          once: true,
        },
      });

      if (radarPolygonRef.current) {
        const polyLength = radarPolygonRef.current.getTotalLength?.() || 600;
        gsap.set(radarPolygonRef.current, {
          strokeDasharray: polyLength,
          strokeDashoffset: polyLength,
        });
        gsap.to(radarPolygonRef.current, {
          strokeDashoffset: 0,
          duration: 1.6,
          delay: 0.35,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '.radar-card-trigger',
            start: 'top 82%',
            once: true,
          },
        });
      }

      gsap.from('.radar-fill-poly', {
        opacity: 0,
        scale: 0.75,
        transformOrigin: '140px 140px',
        duration: 1.2,
        delay: 0.55,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.radar-card-trigger',
          start: 'top 82%',
          once: true,
        },
      });

      // Circular SVG Progress Bars + Animated GSAP Counters (0 -> X%)
      const gaugeCircles = gsap.utils.toArray('.skill-ring-progress');
      gaugeCircles.forEach((circle) => {
        const targetPct = Number(circle.getAttribute('data-pct') || 0);
        const circumference = Number(circle.getAttribute('data-circ') || 263.89);
        const targetOffset = circumference - (circumference * targetPct) / 100;

        gsap.fromTo(
          circle,
          { strokeDashoffset: circumference },
          {
            strokeDashoffset: targetOffset,
            duration: 1.5,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: circle,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      const counterNodes = gsap.utils.toArray('.skill-pct-counter');
      counterNodes.forEach((node) => {
        const targetVal = Number(node.getAttribute('data-target') || 0);
        const counterObj = { val: 0 };
        gsap.to(counterObj, {
          val: targetVal,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 86%',
            once: true,
          },
          onUpdate: () => {
            node.textContent = `${Math.round(counterObj.val)}%`;
          },
        });
      });

      gsap.from('.skill-pill-tag', {
        scale: 0.86,
        opacity: 0,
        y: 16,
        duration: 0.65,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.skill-pills-wrap',
          start: 'top 88%',
        },
      });

      // 5. FORMATION — Fade-Up Stagger
      gsap.from('.formation-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#formation',
          start: 'top 80%',
        },
      });

      // 6. CONTACT — Icons & Links One-by-One Stagger
      gsap.from('.contact-header-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 82%',
        },
      });

      gsap.from('.contact-link-item', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.contact-links-grid',
          start: 'top 85%',
        },
      });
    }, appRef);

    return () => ctx.revert();
  }, []);

  const radarData = computeRadarCoordinates(PROFILE_DATA.skills);
  const radarPolygonPoints = radarData.map((pt) => `${pt.x},${pt.y}`).join(' ');
  const ringLevels = [0.33, 0.66, 1];
  const circleRadius = 42;
  const circleCircumference = Number((2 * Math.PI * circleRadius).toFixed(2));

  const navLinks = [
    { label: 'À propos', href: '#a-propos' },
    { label: 'Expérience', href: '#experience' },
    { label: 'Compétences', href: '#competences' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div ref={appRef} className="relative min-h-screen bg-snow text-graphite selection:bg-coral selection:text-snow">
      {/* Global CSS Noise Texture via Inline SVG <feTurbulence> at 0.05 Opacity */}
      <svg className="noise-overlay" aria-hidden="true">
        <filter id="architectural-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="4"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#architectural-noise)" />
      </svg>

      {/* =====================================================================
          A. NAVBAR — "La Signature Flottante"
      ===================================================================== */}
      <header className="fixed top-4 md:top-6 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
        <nav
          aria-label="Navigation principale"
          className={`pointer-events-auto flex items-center justify-between gap-3 md:gap-8 px-4 sm:px-6 py-2.5 md:py-3 rounded-full transition-all duration-500 ${
            isScrolled
              ? 'bg-snow/70 backdrop-blur-xl text-ink border border-ink/10 shadow-architectural'
              : 'bg-transparent text-snow border border-white/10'
          }`}
        >
          {/* Initiales / Signature courte */}
          <a
            href="#hero"
            className="interactive-lift flex items-center gap-2 font-sans font-extrabold tracking-tight text-sm md:text-base whitespace-nowrap"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-coral" />
            <span>{PROFILE_DATA.shortSignature}</span>
          </a>

          {/* Liens d'ancrage Desktop */}
          <ul className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`interactive-lift inline-block py-1 transition-colors ${
                    isScrolled
                      ? 'text-graphite/80 hover:text-coral'
                      : 'text-snow/80 hover:text-snow'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Télécharger CV + Bouton Menu Mobile */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE_DATA.cvPdfUrl}
              download="CV-Jordan-Fabrice-Nomasso-Fouohon.pdf"
              className="btn-magnetic inline-flex items-center gap-2 bg-coral text-snow font-sans font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-full shadow-sm hover:bg-coral/90 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Télécharger CV</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className={`md:hidden p-2.5 rounded-full transition-colors ${
                isScrolled
                  ? 'bg-ink/5 text-ink hover:bg-ink/10'
                  : 'bg-white/10 text-snow hover:bg-white/20'
              }`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Menu Mobile Arrondi */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto md:hidden absolute top-16 inset-x-4 bg-snow/95 backdrop-blur-2xl text-ink border border-ink/10 rounded-[2rem] p-6 shadow-architectural">
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2.5 px-4 rounded-full font-sans font-semibold text-base text-ink hover:bg-coral/10 hover:text-coral transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-coral" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* =====================================================================
          B. SECTION HERO — "La Première Impression"
      ===================================================================== */}
      <section
        id="hero"
        className="relative min-h-[100dvh] w-full bg-ink text-snow flex flex-col justify-center items-center overflow-hidden px-5 sm:px-8 pt-24 pb-14"
      >
        {/* Sentinelle IntersectionObserver pour le morphing de la Navbar */}
        <div
          ref={heroSentinelRef}
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-24 pointer-events-none"
        />

        {/* Texture Architecturale Unsplash + Overlay Gradient Lourd */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            src={PROFILE_DATA.heroAmbianceImage}
            alt=""
            aria-hidden="true"
            className="hero-bg-media w-full h-full object-cover object-center opacity-20 mix-blend-luminosity"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 30%, rgba(232, 99, 74, 0.14) 0%, rgba(28, 28, 30, 0.88) 48%, #1C1C1E 92%)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/60 to-ink" />
        </div>

        {/* Contenu Centré Verticalement */}
        <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-center text-center">
          {/* Photo de profil Placeholder Gris Cercle 120-160px avec Bordure Accent 2px */}
          <div className="hero-stagger mb-6 md:mb-8">
            <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full border-2 border-coral p-1.5 bg-ink/80 shadow-2xl">
              {PROFILE_DATA.photoUrl ? (
                <img
                  src={PROFILE_DATA.photoUrl}
                  alt={PROFILE_DATA.fullName}
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <div
                  className="w-full h-full rounded-full bg-graphite flex flex-col items-center justify-center select-none"
                  title="Emplacement photo de profil — Jordan Fabrice Nomasso Fouohon"
                >
                  <span className="font-sans font-extrabold text-3xl md:text-4xl tracking-tighter text-snow">
                    {PROFILE_DATA.initials}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-coral mt-0.5">
                    PORTFOLIO
                  </span>
                </div>
              )}
              <span
                aria-hidden="true"
                className="absolute bottom-2 right-2 w-3.5 h-3.5 rounded-full bg-coral ring-4 ring-ink"
              />
            </div>
          </div>

          {/* Nom en Sans Gras Massif (Tracking Serré) */}
          <h1 className="hero-stagger font-sans font-extrabold tracking-tight text-4xl sm:text-6xl md:text-7xl lg:text-[5.15rem] leading-[1.03] text-snow max-w-4xl">
            <span className="block">{PROFILE_DATA.firstLineName}</span>
            <span className="block text-snow/95">{PROFILE_DATA.secondLineName}</span>
          </h1>

          {/* Titre Professionnel en Serif Italique Élégant sous le nom */}
          <p className="hero-stagger mt-4 md:mt-5 font-serif italic font-medium text-2xl sm:text-3xl md:text-4xl text-coral max-w-3xl leading-snug">
            {PROFILE_DATA.title}
          </p>

          {/* Spécialités secondaires en pilule subtile */}
          <p className="hero-stagger mt-3 font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-snow/60 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">
            {PROFILE_DATA.subtitleTag}
          </p>

          {/* 3 Indicateurs en Monospace avec Séparateurs | */}
          <div className="hero-stagger mt-7 md:mt-9 flex flex-wrap items-center justify-center gap-y-2 gap-x-4 sm:gap-x-6 font-mono text-xs sm:text-sm text-snow/85 bg-white/[0.04] border border-white/10 px-6 py-3 rounded-full">
            {PROFILE_DATA.stats.map((stat, index) => (
              <React.Fragment key={stat.label}>
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-coral">{stat.value}</span>
                  <span className="text-snow/80">{stat.label}</span>
                </div>
                {index < PROFILE_DATA.stats.length - 1 && (
                  <span aria-hidden="true" className="text-white/25 select-none">
                    |
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Deux Boutons CTA : Télécharger CV (Accent) + Me contacter (Outline) */}
          <div className="hero-stagger mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <a
              href={PROFILE_DATA.cvPdfUrl}
              download="CV-Jordan-Fabrice-Nomasso-Fouohon.pdf"
              className="btn-magnetic w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-coral text-snow font-sans font-semibold text-sm sm:text-base px-8 py-4 rounded-full shadow-lg shadow-coral/25 hover:bg-coral/95"
            >
              <Download className="w-4 h-4" />
              <span>Télécharger CV</span>
            </a>

            <a
              href="#contact"
              className="btn-magnetic w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-transparent border border-snow/30 text-snow font-sans font-semibold text-sm sm:text-base px-8 py-4 rounded-full hover:border-coral hover:text-coral"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Me contacter</span>
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          C. À PROPOS — "Le Manifeste Personnel"
      ===================================================================== */}
      <section
        id="a-propos"
        className="relative w-full bg-snow py-24 md:py-32 px-5 sm:px-8 architectural-grid"
      >
        <div className="max-w-6xl mx-auto">
          <div className="bg-snow border border-ink/[0.07] rounded-[2.5rem] md:rounded-[3rem] p-8 sm:p-12 md:p-16 shadow-architectural">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Colonne Gauche : Titre Dramatique Serif Italique */}
              <div className="lg:col-span-4 flex flex-col justify-between">
                <div>
                  <span className="about-text-reveal inline-block font-mono text-xs uppercase tracking-[0.2em] text-coral mb-3">
                    01 / Manifeste Personnel
                  </span>
                  <h2 className="about-text-reveal font-serif italic font-semibold text-5xl sm:text-6xl text-ink leading-[1.05]">
                    À propos
                  </h2>
                  <p className="about-text-reveal mt-4 font-mono text-xs text-graphite/65 leading-relaxed">
                    Polyvalence éditoriale, création visuelle, organisation exécutive & culture du résultat.
                  </p>
                </div>

                {/* Ligne séparatrice mobile */}
                <div className="lg:hidden mt-6 h-[2px] w-20 bg-coral rounded-full" />
              </div>

              {/* Ligne Verticale Accent Fine (2px) séparant les deux colonnes sur Desktop */}
              <div className="hidden lg:flex lg:col-span-1 justify-center self-stretch">
                <div className="about-line-divider w-[2px] h-full min-h-[220px] bg-coral rounded-full" />
              </div>

              {/* Colonne Droite : Texte de présentation (18-20px, interligne généreux) */}
              <div className="lg:col-span-7 space-y-6">
                <p className="about-text-reveal font-sans font-medium text-[18px] md:text-[20px] leading-[1.8] text-ink">
                  {PROFILE_DATA.about.lead}
                </p>
                <p className="about-text-reveal font-sans font-normal text-[18px] md:text-[19px] leading-[1.85] text-graphite/85">
                  {PROFILE_DATA.about.body}
                </p>

                {/* Badges de Piliers */}
                <div className="about-text-reveal pt-2 flex flex-wrap gap-2.5">
                  {[
                    'Communication Digitale & Média',
                    'Création de Contenu & Infographie',
                    'Assistance de Direction',
                    'Développement Commercial & IA',
                  ].map((pillar) => (
                    <span
                      key={pillar}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-ink bg-ink/[0.04] border border-ink/10 px-4 py-2 rounded-full"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-coral" />
                      {pillar}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Indicateurs d'Impact Vérifiables */}
            <div className="about-metrics-grid mt-12 pt-10 border-t border-ink/10 grid grid-cols-1 md:grid-cols-3 gap-5">
              {PROFILE_DATA.about.metrics.map((item) => (
                <div
                  key={item.figure}
                  className="about-metric-card bg-ink/[0.025] border border-ink/[0.06] rounded-[2rem] p-6 flex flex-col justify-between"
                >
                  <span className="font-sans font-extrabold text-3xl md:text-4xl tracking-tight text-coral">
                    {item.figure}
                  </span>
                  <p className="mt-2 font-sans text-sm text-graphite/80 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          D. EXPÉRIENCE — "La Timeline Vivante"
      ===================================================================== */}
      <section
        id="experience"
        className="relative w-full bg-[#F3F2EE] py-24 md:py-32 px-5 sm:px-8 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto">
          {/* En-tête de Section */}
          <div className="max-w-2xl mb-16 md:mb-20">
            <span className="experience-header-reveal inline-block font-mono text-xs uppercase tracking-[0.2em] text-coral mb-3">
              02 / Parcours Professionnel
            </span>
            <h2 className="experience-header-reveal font-sans font-extrabold tracking-tight text-3xl sm:text-5xl text-ink">
              Expériences &{' '}
              <span className="font-serif italic font-semibold text-coral">
                Engagements Clés
              </span>
            </h2>
            <p className="experience-header-reveal mt-4 font-sans text-base sm:text-lg text-graphite/75 leading-relaxed">
              Du studio photographique du Plateau à la croissance numérique d’un média d’actualité et à la représentation des collaborateurs.
            </p>
          </div>

          {/* Conteneur Timeline Verticale */}
          <div className="relative">
            {/* Ligne fine 1px couleur accent — à gauche sur mobile, au centre sur desktop */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-4 md:left-1/2 md:-translate-x-1/2 w-[1px] bg-coral/45"
            />

            <div className="space-y-10 md:space-y-14">
              {PROFILE_DATA.experiences.map((exp, index) => {
                const isLeftDesktop = index % 2 === 0;
                return (
                  <div
                    key={`${exp.company}-${exp.period}`}
                    className="timeline-item-row relative grid grid-cols-1 md:grid-cols-2 items-center"
                  >
                    {/* Point (Dot) Accent sur la Timeline */}
                    <span
                      aria-hidden="true"
                      className="timeline-dot absolute left-4 md:left-1/2 -translate-x-1/2 top-8 md:top-1/2 md:-translate-y-1/2 z-20 w-4 h-4 rounded-full bg-coral border-[3px] border-snow shadow-md"
                    />

                    {/* Carte positionnée en alternance gauche / droite sur desktop, tout aligné sur mobile */}
                    <div
                      className={`pl-12 md:pl-0 ${
                        isLeftDesktop
                          ? 'md:col-start-1 md:pr-12 lg:pr-16'
                          : 'md:col-start-2 md:pl-12 lg:pl-16'
                      }`}
                    >
                      <div className="timeline-card-anim">
                        <article className="experience-card bg-snow rounded-[2rem] p-7 sm:p-8 md:p-9 shadow-architectural border border-ink/[0.06]">
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <span className="font-mono text-xs sm:text-sm font-medium text-coral tracking-wide">
                              {exp.period}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-graphite/50 bg-ink/[0.04] px-3 py-1 rounded-full">
                              <Briefcase className="w-3 h-3 text-coral" />
                              0{index + 1}
                            </span>
                          </div>

                          <h3 className="font-sans font-bold text-xl sm:text-2xl text-ink tracking-tight leading-snug">
                            {exp.role}
                          </h3>

                          <p className="mt-1 font-sans font-normal text-sm sm:text-base text-graphite/65">
                            {exp.company}
                          </p>

                          <p className="mt-4 font-sans text-sm sm:text-[15.5px] leading-relaxed text-graphite/85">
                            {exp.description}
                          </p>

                          <div className="mt-5 pt-4 border-t border-ink/[0.06] flex flex-wrap gap-2">
                            {exp.highlights.map((tag) => (
                              <span
                                key={tag}
                                className="font-mono text-[11px] text-graphite/80 bg-[#F3F2EE] px-3.5 py-1.5 rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </article>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          E. COMPÉTENCES — "Le Tableau de Bord"
      ===================================================================== */}
      <section
        id="competences"
        className="relative w-full bg-snow py-24 md:py-32 px-5 sm:px-8 architectural-grid"
      >
        <div className="max-w-6xl mx-auto">
          {/* En-tête de Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
            <div className="max-w-2xl">
              <span className="skills-header-reveal inline-block font-mono text-xs uppercase tracking-[0.2em] text-coral mb-3">
                03 / Tableau de Bord des Savoir-Faire
              </span>
              <h2 className="skills-header-reveal font-sans font-extrabold tracking-tight text-3xl sm:text-5xl text-ink">
                Architecture de{' '}
                <span className="font-serif italic font-semibold text-coral">
                  Compétences
                </span>
              </h2>
            </div>
            <p className="skills-header-reveal font-mono text-xs text-graphite/65 max-w-sm">
              Visualisation croisée des 5 piliers opérationnels : maîtrise éditoriale, croissance social media, création visuelle et IA.
            </p>
          </div>

          {/* Bento Dashboard : Radar SVG Animé + 5 Cartes de Maîtrise Circulaires SVG */}
          <div className="skills-bento-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Carte Radar de Synthèse (Pattern 1) */}
            <div className="skill-bento-card radar-card-trigger bg-ink text-snow rounded-[2.5rem] p-7 sm:p-8 shadow-architectural flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-coral">
                    SYNTHÈSE 360°
                  </span>
                  <h3 className="font-sans font-bold text-lg text-snow mt-1">
                    Profil Polyvalent
                  </h3>
                </div>
                <span className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-coral" />
                </span>
              </div>

              {/* Graphique Radar SVG Animé */}
              <div className="my-4 flex items-center justify-center">
                <svg
                  viewBox="0 0 280 280"
                  className="w-full max-w-[260px] h-auto overflow-visible"
                  role="img"
                  aria-label="Radar des 5 compétences clés"
                >
                  {/* Polygones de Niveaux Concentriques */}
                  {ringLevels.map((lvl) => {
                    const ringPts = PROFILE_DATA.skills
                      .map((_, idx) => {
                        const angle =
                          (Math.PI * 2 * idx) / PROFILE_DATA.skills.length - Math.PI / 2;
                        const rx = 140 + 92 * lvl * Math.cos(angle);
                        const ry = 140 + 92 * lvl * Math.sin(angle);
                        return `${rx.toFixed(1)},${ry.toFixed(1)}`;
                      })
                      .join(' ');
                    return (
                      <polygon
                        key={lvl}
                        points={ringPts}
                        fill="none"
                        stroke="rgba(250, 250, 250, 0.12)"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {/* Axes Radiaux Apparaissant Un par Un */}
                  {radarData.map((pt) => (
                    <line
                      key={pt.shortLabel}
                      className="radar-axis-line"
                      x1="140"
                      y1="140"
                      x2={pt.axisX}
                      y2={pt.axisY}
                      stroke="rgba(250, 250, 250, 0.18)"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                  ))}

                  {/* Remplissage Subtil du Polygone */}
                  <polygon
                    className="radar-fill-poly"
                    points={radarPolygonPoints}
                    fill="rgba(232, 99, 74, 0.22)"
                  />

                  {/* Contour du Polygone Dessiné via stroke-dashoffset */}
                  <polygon
                    ref={radarPolygonRef}
                    points={radarPolygonPoints}
                    fill="none"
                    stroke="#E8634A"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />

                  {/* Sommets & Labels Monospace */}
                  {radarData.map((pt) => (
                    <g key={`vertex-${pt.shortLabel}`}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="4"
                        fill="#E8634A"
                        stroke="#FAFAFA"
                        strokeWidth="1.5"
                      />
                      <text
                        x={pt.labelX}
                        y={pt.labelY}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="fill-snow/80 font-mono text-[9.5px] tracking-wider"
                      >
                        {pt.shortLabel}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              <p className="font-mono text-[11px] text-snow/60 text-center">
                Équilibre entre stratégie éditoriale, image & exécution terrain
              </p>
            </div>

            {/* 5 Cartes de la Grille de Maîtrise (Pattern 2 : Compteur GSAP + Jauge Circulaire SVG) */}
            {PROFILE_DATA.skills.map((skill, idx) => (
              <div
                key={skill.name}
                className="skill-bento-card experience-card bg-snow border border-ink/[0.08] rounded-[2.5rem] p-7 sm:p-8 shadow-architectural flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-coral font-medium">
                      0{idx + 1} / {skill.shortLabel}
                    </span>
                    <h3 className="mt-2 font-sans font-bold text-lg sm:text-xl text-ink tracking-tight leading-snug">
                      {skill.name}
                    </h3>
                  </div>

                  {/* Jauge Circulaire SVG Animée (stroke-dasharray) + Compteur GSAP */}
                  <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                    <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r={circleRadius}
                        fill="none"
                        stroke="rgba(28, 28, 30, 0.08)"
                        strokeWidth="6"
                      />
                      <circle
                        className="skill-ring-progress"
                        data-pct={skill.percentage}
                        data-circ={circleCircumference}
                        cx="50"
                        cy="50"
                        r={circleRadius}
                        fill="none"
                        stroke="#E8634A"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={circleCircumference}
                        strokeDashoffset={circleCircumference}
                      />
                    </svg>
                    <span
                      className="skill-pct-counter absolute font-mono font-semibold text-base text-ink"
                      data-target={skill.percentage}
                    >
                      0%
                    </span>
                  </div>
                </div>

                <p className="mt-5 pt-4 border-t border-ink/[0.06] font-sans text-sm text-graphite/80 leading-relaxed">
                  {skill.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Tags de Savoir-Faire Opérationnels */}
          <div className="skill-pills-wrap mt-10 bg-[#F3F2EE] border border-ink/[0.05] rounded-[2rem] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-graphite/70 flex items-center gap-2">
                <Layers className="w-4 h-4 text-coral" />
                Champs d’application pratiqués
              </span>
              <span className="font-mono text-xs text-coral">
                Pratique confirmée & veille IA continue
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {PROFILE_DATA.skillPills.map((pill) => (
                <span
                  key={pill}
                  className="skill-pill-tag interactive-lift inline-flex items-center gap-1.5 bg-snow border border-ink/[0.08] text-ink font-sans font-medium text-xs sm:text-sm px-4 py-2 rounded-full shadow-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-coral" />
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          F. FORMATION — "Les Fondations"
      ===================================================================== */}
      <section
        id="formation"
        className="relative w-full bg-ink text-snow py-24 md:py-32 px-5 sm:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="mb-14">
            <span className="formation-reveal inline-block font-mono text-xs uppercase tracking-[0.2em] text-coral mb-3">
              04 / Les Fondations
            </span>
            <h2 className="formation-reveal font-sans font-extrabold tracking-tight text-3xl sm:text-5xl text-snow">
              Formation &{' '}
              <span className="font-serif italic font-semibold text-coral">
                Apprentissages
              </span>
            </h2>
          </div>

          {/* Cartes Empilées Verticalement */}
          <div className="space-y-5">
            {PROFILE_DATA.education.map((edu) => (
              <div
                key={`${edu.year}-${edu.degree}`}
                className="formation-reveal"
              >
                <article className="experience-card bg-graphite/70 border border-white/10 rounded-[2rem] p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-coral font-medium">
                      <GraduationCap className="w-4 h-4" />
                      {edu.year}
                    </span>
                    <h3 className="font-sans font-bold text-lg sm:text-xl text-snow tracking-tight">
                      {edu.degree}
                    </h3>
                    <p className="font-sans font-normal text-sm sm:text-base text-snow/65">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-snow/70 bg-white/[0.05] border border-white/10 px-4 py-2 rounded-full">
                      <Award className="w-3.5 h-3.5 text-coral" />
                      Acquis validés
                    </span>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          G. CONTACT — "Le Pont"
      ===================================================================== */}
      <section
        id="contact"
        className="relative w-full bg-graphite text-snow py-24 md:py-32 px-5 sm:px-8 overflow-hidden"
      >
        {/* Halo Architectural Corail */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 w-[32rem] h-[32rem] rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #E8634A 0%, transparent 70%)' }}
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="bg-ink/85 border border-white/10 rounded-[2.5rem] md:rounded-[3rem] p-8 sm:p-12 md:p-16 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Appel Principal */}
              <div className="lg:col-span-6 space-y-6">
                <span className="contact-header-reveal inline-block font-mono text-xs uppercase tracking-[0.2em] text-coral">
                  05 / Le Pont
                </span>
                <h2 className="contact-header-reveal font-serif italic font-semibold text-5xl sm:text-6xl md:text-7xl text-snow leading-[1.02]">
                  Travaillons ensemble
                </h2>
                <p className="contact-header-reveal font-sans text-base sm:text-lg text-snow/75 leading-relaxed max-w-xl">
                  Disponible pour piloter votre communication digitale, dynamiser vos communautés en ligne, concevoir vos supports visuels ou accompagner vos équipes commerciales et administratives.
                </p>

                {/* Boutons CTA Magnétiques */}
                <div className="contact-header-reveal pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <a
                    href="mailto:jordan.nomasso@contact-pro.ci?subject=Collaboration%20%E2%80%94%20Jordan%20Fabrice%20Nomasso%20Fouohon"
                    className="btn-magnetic inline-flex items-center justify-center gap-3 bg-coral text-snow font-sans font-bold text-base px-8 py-4 rounded-full shadow-xl shadow-coral/25 hover:bg-coral/95"
                  >
                    <Mail className="w-5 h-5" />
                    <span>Envoyer un message</span>
                  </a>

                  <a
                    href={PROFILE_DATA.cvPdfUrl}
                    download="CV-Jordan-Fabrice-Nomasso-Fouohon.pdf"
                    className="btn-magnetic inline-flex items-center justify-center gap-2.5 bg-white/[0.06] border border-white/15 text-snow font-sans font-semibold text-sm sm:text-base px-7 py-4 rounded-full hover:border-coral hover:text-coral"
                  >
                    <Download className="w-4 h-4" />
                    <span>Télécharger mon CV</span>
                  </a>
                </div>
              </div>

              {/* Liens de Contact avec Lift + Underline Animé */}
              <div className="contact-links-grid lg:col-span-6 space-y-3.5">
                {PROFILE_DATA.contacts.map((item) => {
                  const IconComponent = item.icon;
                  const isExternal = item.href.startsWith('http');
                  return (
                    <div key={item.id} className="contact-link-item">
                      <a
                        href={item.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className="group interactive-lift flex items-center justify-between gap-4 bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-coral/50 rounded-[2rem] p-4 sm:p-5 transition-colors"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <span className="w-12 h-12 rounded-full bg-coral/15 border border-coral/30 flex items-center justify-center shrink-0 group-hover:bg-coral group-hover:text-snow text-coral transition-colors">
                            <IconComponent className="w-5 h-5" />
                          </span>
                          <div className="min-w-0">
                            <span className="block font-mono text-[11px] uppercase tracking-wider text-snow/50">
                              {item.label}
                            </span>
                            <span className="contact-link-underline inline-block font-sans font-semibold text-sm sm:text-base text-snow truncate max-w-full">
                              {item.value}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight className="w-5 h-5 text-snow/40 group-hover:text-coral shrink-0 transition-colors" />
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          H. PIED DE PAGE
      ===================================================================== */}
      <footer className="relative w-full bg-graphite">
        <div className="w-full bg-[#111113] text-snow rounded-t-[4rem] px-6 sm:px-10 py-12 md:py-14 border-t border-white/10">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <p className="font-sans font-bold text-base sm:text-lg text-snow tracking-tight">
                {PROFILE_DATA.fullName}
              </p>
              <p className="mt-1 font-sans text-xs sm:text-sm text-snow/55">
                Fait avec le vibe coding • {new Date().getFullYear()}
              </p>
            </div>

            {/* Indicateur "En ligne" avec point vert pulsant et texte monospace */}
            <div className="inline-flex items-center gap-3 bg-white/[0.04] border border-white/10 px-5 py-2.5 rounded-full">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-snow/85">
                En ligne • Abidjan, CI
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
