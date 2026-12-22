
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { toAbsoluteUrl } from '@/lib/helpers';
import { Container } from '@/components/common/container';

const footerColumns = [
  {
    title: 'DÉCOUVRIR',
    links: [
      { label: 'Structures', path: '/partners/structures' },
      { label: 'Experts', path: '/partners/experts' },
      { label: 'Marché B2B', path: '/marketplace' },
      { label: 'Opportunités', path: '/opportunities' },
      { label: 'Ressources', path: '/resources' },
    ],
  },
  {
    title: 'PARTICIPER',
    links: [
      { label: 'Créer un compte', path: '/register' },
      { label: 'Se connecter', path: '/login' },
      {
        label: 'Événements de réseautage',
        path: '/networking-events',
      },
      { label: 'Agenda', path: '/agenda' },
      { label: 'Questions fréquentes', path: '/faq' },
    ],
  },
  {
    title: 'À PROPOS',
    links: [
      { label: 'Qui sommes-nous', path: '/about' },
      { label: 'Actualités', path: '/news' },
      { label: 'Nos partenaires', path: '/partners' },
      { label: 'Contact', path: '/contact' },
    ],
  },
];

const legalLinks = [
  { label: 'Mentions légales', path: '/legal-notice' },
  {
    label: 'Politique de confidentialité',
    path: '/privacy-policy',
  },
  {
    label: "Conditions d'utilisation",
    path: '/terms',
  },
  { label: 'Gérer les cookies', path: '/cookies' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative w-full bg-[#171F45] text-white">

      <Container width="fixed" className="!px-5 lg:!px-6">

        {/* MAIN FOOTER */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16 py-14 lg:py-16">

          {/* BRAND COLUMN */}
          <div className="flex flex-col items-start">

            {/* LOGO */}
            <Link to="/" className="inline-flex mb-8">
              <img
                src={toAbsoluteUrl('/media/app/logobcd.png')}
                alt="Business Country Desk"
                className="h-[68px] w-auto object-contain"
              />
            </Link>

            {/* DESCRIPTION */}
            <p className="text-[17px] leading-[1.9] text-[#C5CCDF] max-w-[340px]">
              La plateforme de mise en relation économique entre acteurs
              de la Méditerranée et du reste du monde.
            </p>

            {/* SOCIAL MEDIA */}
            <div className="flex items-center gap-3 mt-7">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="size-[50px] rounded-full bg-[#242E55] flex items-center justify-center text-[#D7DEEF] font-bold text-2xl hover:bg-[#344477] transition-colors"
              >
                f
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="size-[50px] rounded-full bg-[#242E55] flex items-center justify-center text-[#D7DEEF] font-bold text-lg hover:bg-[#344477] transition-colors"
              >
                in
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="size-[50px] rounded-full bg-[#242E55] flex items-center justify-center text-[#D7DEEF] text-2xl hover:bg-[#344477] transition-colors"
              >
                𝕏
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="size-[50px] rounded-full bg-[#242E55] flex items-center justify-center text-[#D7DEEF] text-lg hover:bg-[#344477] transition-colors"
              >
                ▶
              </a>

            </div>
          </div>

          {/* NAVIGATION COLUMNS */}
          {footerColumns.map((column) => (
            <div key={column.title} className="flex flex-col">

              <h3 className="text-[15px] font-bold tracking-[1.5px] text-white mb-5">
                {column.title}
              </h3>

              <ul className="flex flex-col gap-3.5">

                {column.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-[17px] text-[#C5CCDF] hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}

              </ul>
            </div>
          ))}

        </div>

        {/* BOTTOM FOOTER */}
        <div className="border-t border-white/10 py-6">

          <div className="flex flex-col lg:flex-row items-center justify-between gap-5">

            {/* COPYRIGHT */}
            <p className="text-[16px] text-[#C5CCDF] text-center lg:text-left">
              © {currentYear} Business Country Desk
            </p>

            {/* LEGAL LINKS */}
            <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3">

              {legalLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-[15px] text-[#C5CCDF] hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}

            </div>

          </div>

        </div>

      </Container>

      {/* BACK TO TOP */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Retour en haut"
        className="absolute right-5 lg:right-8 bottom-[90px] size-[60px] rounded-full bg-[#293B70] hover:bg-[#344477] text-white flex items-center justify-center shadow-lg transition-all duration-200"
      >
        <ArrowUp size={24} />
      </button>

    </footer>
  );
}
