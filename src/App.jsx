import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronLeft,
  ChevronRight, Heart, Menu, MessageCircle, ShieldCheck, Smile, Sparkles,
  Stethoscope, X
} from 'lucide-react';
import draEduarda from './assets/dra-eduarda.webp';
import heroEduarda from './assets/hero-eduarda.webp';
import casoProtese from './assets/caso-protese.webp';
import casoClinico from './assets/caso-clinico.webp';

// Configure aqui o WhatsApp da clínica: código do país + DDD + número, somente dígitos.
const WHATSAPP_NUMBER = '5581XXXXXXXXX';
const whatsappMessage = 'Olá, gostaria de informações e de agendar uma consulta com a Dra. Eduarda Parizi.';
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

const treatments = [
  { icon: Sparkles, title: 'Estética dental', text: 'Cuidados voltados à harmonia e à beleza do sorriso, respeitando a naturalidade de cada paciente.' },
  { icon: Stethoscope, title: 'Implantes', text: 'Planejamento individualizado para recuperar função, conforto e segurança ao sorrir.' },
  { icon: Smile, title: 'Próteses fixas e removíveis', text: 'Soluções protéticas pensadas para devolver função mastigatória e confiança.' },
  { icon: ShieldCheck, title: 'Reabilitação oral', text: 'Cuidado integrado para recuperar saúde, equilíbrio e qualidade de vida.' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = Math.max(window.scrollY, 0);
      const scrollingDown = currentScrollY > lastScrollY.current;

      setScrolled(currentScrollY > 30);

      // Mantém o header visível no topo e enquanto o menu mobile estiver aberto.
      if (currentScrollY < 100 || menuOpen || !scrollingDown) {
        setHeaderHidden(false);
      } else {
        setHeaderHidden(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const openLightbox = (src, alt) => setActiveImage({ src, alt });

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''} ${headerHidden && !menuOpen ? 'header-hidden' : ''}`}>
        <a className="brand" href="#inicio" onClick={closeMenu} aria-label="Dra. Eduarda Parizi - início">
          <img className="brand-logo" src="/logo.png" alt="Eduarda Parizi" />
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#inicio" onClick={closeMenu}>Início</a>
          <a href="#sobre" onClick={closeMenu}>Sobre mim</a>
          <a href="#tratamentos" onClick={closeMenu}>Tratamentos</a>
          <a href="#resultados" onClick={closeMenu}>Resultados</a>
          <a href="#contato" onClick={closeMenu}>Contato</a>
        </nav>
        <a className="header-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
          <MessageCircle size={17} /> Agende sua consulta
        </a>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow light">ODONTOLOGIA COM CUIDADO E EXCELÊNCIA</p>
            <h1>Sorriso saudável,<br /><em>autoestima em alta.</em></h1>
            <p className="hero-description">Cuidados odontológicos de excelência, com um atendimento humanizado e personalizado para você.</p>
            <a className="button button-gold" href={whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle size={21} /> Agende sua consulta <ArrowUpRight size={17} />
            </a>
            <div className="hero-points">
              <div><ShieldCheck /><span>Atendimento<br />personalizado</span></div>
              <i />
              <div><Sparkles /><span>Cuidado em<br />cada detalhe</span></div>
              <i />
              <div><Heart /><span>Respeito à sua<br />individualidade</span></div>
            </div>
          </div>
          <div className="hero-media">
            <img src={heroEduarda} alt="Dra. Eduarda Parizi em seu consultório" fetchPriority="high" />
          </div>
          <a className="scroll-hint" href="#sobre"><span>Conheça a profissional</span><ArrowDown size={16} /></a>
        </section>

        <section className="about section-wrap" id="sobre">
          <div className="about-copy reveal">
            <p className="eyebrow">PRAZER, SOU A EDUARDA</p>
            <h2>Um cuidado que vai além do <em>sorriso.</em></h2>
            <p>Sou a Dra. Eduarda Parizi, cirurgiã-dentista. Acredito que cada sorriso conta uma história e merece atenção individual, escuta e cuidado em todas as etapas.</p>
            <p>Meu compromisso é oferecer uma experiência acolhedora, com planejamento cuidadoso e atenção aos detalhes, para que você se sinta seguro(a) durante todo o tratamento.</p>
            <a className="text-link" href="#tratamentos">Conheça os tratamentos <ArrowRight size={17} /></a>
          </div>
          <div className="about-photo-wrap reveal">
            <div className="photo-outline" />
            <img src={draEduarda} alt="Dra. Eduarda Parizi em seu consultório" className="about-photo" />
            <div className="photo-caption"><span className="caption-icon"><Heart size={19} /></span><span><strong>Cuidado em cada detalhe</strong><small>Atendimento próximo e individualizado</small></span></div>
          </div>
        </section>

        <section className="treatments section-wrap" id="tratamentos">
          <div className="section-heading reveal">
            <p className="eyebrow">CUIDADO PERSONALIZADO</p>
            <h2>Tratamentos pensados <em>para você.</em></h2>
            <p>Da prevenção à reabilitação, cada etapa é planejada com atenção às suas necessidades.</p>
          </div>
          <div className="treatment-grid">
            {treatments.map(({ icon: Icon, title, text }, index) => (
              <article className="treatment-card reveal" key={title} style={{ transitionDelay: `${index * 80}ms` }}>
                <span className="treatment-icon"><Icon size={25} strokeWidth={1.5} /></span>
                <span className="card-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={`Consultar sobre ${title}`}><ArrowUpRight size={19} /></a>
              </article>
            ))}
          </div>
          <p className="disclaimer">Os procedimentos indicados são definidos após avaliação clínica individual.</p>
        </section>

        <section className="featured-case">
          <div className="featured-copy reveal">
            <p className="eyebrow light">TRANSFORMAÇÕES COM PLANEJAMENTO</p>
            <h2>Mais que estética:<br /><em>saúde e confiança.</em></h2>
            <p>Cada caso exige avaliação e um plano de tratamento individualizado. Conheça alguns registros clínicos compartilhados pela Dra. Eduarda.</p>
            <a className="button button-outline-light" href="#resultados">Ver resultados <ArrowRight size={17} /></a>
          </div>
          <button className="featured-image reveal" onClick={() => openLightbox(casoProtese, 'Registro clínico de reabilitação protética')}>
            <img src={casoProtese} alt="Registro clínico de tratamento protético, fase provisória" />
            <span className="image-open"><ArrowUpRight size={18} /> Ampliar imagem</span>
          </button>
        </section>

        <section className="results section-wrap" id="resultados">
          <div className="section-heading centered reveal">
            <p className="eyebrow">CASOS CLÍNICOS</p>
            <h2>Resultados reais, <em>cuidado em cada etapa.</em></h2>
            <p>Uma seleção de registros de casos clínicos. Cada resultado é único e depende das condições e necessidades de cada paciente.</p>
          </div>
          <div className="results-grid">
            <button className="result-card result-wide reveal" onClick={() => openLightbox(casoProtese, 'Caso clínico - prótese fixa e removível')}>
              <img src={casoProtese} alt="Caso clínico com registro de fase provisória e prótese" />
              <span className="result-label">Reabilitação protética <ArrowUpRight size={16} /></span>
            </button>
            <button className="result-card reveal" onClick={() => openLightbox(casoClinico, 'Caso clínico - registro de sorriso')}>
              <img src={casoClinico} alt="Registro clínico de antes e depois de tratamento odontológico" />
              <span className="result-label">Acompanhamento clínico <ArrowUpRight size={16} /></span>
            </button>
          </div>
          <p className="results-note">Imagens clínicas compartilhadas para fins informativos. A indicação e os resultados variam conforme a avaliação de cada paciente.</p>
        </section>

        <section className="values-strip">
          <div><ShieldCheck /><span><strong>Escuta e acolhimento</strong><small>Você é ouvido em cada etapa</small></span></div>
          <div><CalendarDays /><span><strong>Planejamento cuidadoso</strong><small>Tratamento individualizado</small></span></div>
          <div><Heart /><span><strong>Atendimento humanizado</strong><small>Respeito e atenção</small></span></div>
          <div><Smile /><span><strong>Foco na sua saúde</strong><small>Bem-estar além da estética</small></span></div>
        </section>

        <section className="contact section-wrap" id="contato">
          <div className="contact-content reveal">
            <p className="eyebrow light">SEU SORRISO MERECE ATENÇÃO</p>
            <h2>Vamos dar o próximo passo para um sorriso mais <em>saudável?</em></h2>
            <p>Entre em contato para tirar suas dúvidas e saber mais sobre uma avaliação com a Dra. Eduarda Parizi.</p>
            <a className="button button-gold" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={21} /> Agende sua consulta <ArrowUpRight size={17} /></a>
          </div>
          <div className="contact-seal"><img className="seal-logo" src="/logo.png" alt="Eduarda Parizi" /></div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#inicio"><img className="brand-logo" src="/logo.png" alt="Eduarda Parizi" /></a>
        <p>Odontologia com cuidado, respeito e atenção aos detalhes.</p>
        <span className="copyright">© {new Date().getFullYear()} Dra. Eduarda Parizi. Todos os direitos reservados.</span>
      </footer>

      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Fale pelo WhatsApp"><MessageCircle size={25} /></a>

      {activeImage && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={activeImage.alt} onClick={() => setActiveImage(null)}>
          <button className="lightbox-close" onClick={() => setActiveImage(null)} aria-label="Fechar"><X /></button>
          <img src={activeImage.src} alt={activeImage.alt} onClick={(event) => event.stopPropagation()} />
          <p>{activeImage.alt}</p>
        </div>
      )}
    </>
  );
}

export default App;