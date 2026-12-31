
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
    <footer className="relative w-full overflow-hidden bg-[#171F45] text-white">

      <Container
        width="fixed"
        className="
          w-full min-w-0
          !px-4 sm:!px-5
          lg:!px-6 xl:!px-8
          2xl:!px-10
        "
      >
        {/* MAIN FOOTER */}
        <div
          className="
            grid grid-cols-1
            gap-9
            py-10
            sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 sm:py-12
            lg:grid-cols-4 lg:gap-10 lg:py-14
            xl:gap-14 xl:py-16
            2xl:gap-16
          "
        >
          {/* BRAND COLUMN */}
          <div className="flex min-w-0 flex-col items-start">

            {/* LOGO */}
            <Link
              to="/"
              className="mb-5 inline-flex sm:mb-6 lg:mb-8"
            >
              <img
                src={toAbsoluteUrl('/media/app/logobcd.png')}
                alt="Business Country Desk"
                className="
                  h-[48px] w-auto max-w-[190px] object-contain
                  sm:h-[56px]
                  lg:h-[62px]
                  xl:h-[68px]
                "
              />
            </Link>

            {/* DESCRIPTION */}
            <p
              className="
                max-w-[340px]
                text-sm leading-7
                text-[#C5CCDF]
                sm:text-base sm:leading-8
                lg:text-[16px]
                xl:text-[17px] xl:leading-[1.9]
              "
            >
              La plateforme de mise en relation économique entre acteurs
              de la Méditerranée et du reste du monde.
            </p>

            {/* SOCIAL MEDIA */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="
                  flex size-10 items-center justify-center
                  rounded-full bg-[#242E55]
                  text-xl font-bold text-[#D7DEEF]
                  transition-colors hover:bg-[#344477]
                  sm:size-11 sm:text-2xl
                  lg:size-[46px]
                "
              >
                f
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="
                  flex size-10 items-center justify-center
                  rounded-full bg-[#242E55]
                  text-base font-bold text-[#D7DEEF]
                  transition-colors hover:bg-[#344477]
                  sm:size-11 sm:text-lg
                  lg:size-[46px]
                "
              >
                in
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="
                  flex size-10 items-center justify-center
                  rounded-full bg-[#242E55]
                  text-xl text-[#D7DEEF]
                  transition-colors hover:bg-[#344477]
                  sm:size-11 sm:text-2xl
                  lg:size-[46px]
                "
              >
                𝕏
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="
                  flex size-10 items-center justify-center
                  rounded-full bg-[#242E55]
                  text-base text-[#D7DEEF]
                  transition-colors hover:bg-[#344477]
                  sm:size-11 sm:text-lg
                  lg:size-[46px]
                "
              >
                ▶
              </a>

            </div>
          </div>

          {/* NAVIGATION COLUMNS */}
          {footerColumns.map((column) => (
            <div
              key={column.title}
              className="flex min-w-0 flex-col"
            >
              <h3
                className="
                  mb-4 text-xs font-bold
                  tracking-[1.5px] text-white
                  sm:mb-5 sm:text-sm
                  lg:text-[15px]
                "
              >
                {column.title}
              </h3>

              <ul className="flex flex-col gap-3 sm:gap-3.5">
                {column.links.map((link) => (
                  <li key={link.path} className="min-w-0">
                    <Link
                      to={link.path}
                      className="
                        break-words text-sm
                        text-[#C5CCDF]
                        transition-colors hover:text-white
                        sm:text-[15px]
                        lg:text-base
                        xl:text-[17px]
                      "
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
        <div className="border-t border-white/10 py-5 sm:py-6">

          <div
            className="
              flex flex-col items-center
              justify-between gap-4
              lg:flex-row lg:gap-5
            "
          >
            {/* COPYRIGHT */}
            <p
              className="
                text-center text-xs
                text-[#C5CCDF]
                sm:text-sm
                lg:text-left lg:text-base
              "
            >
              © {currentYear} Business Country Desk
            </p>

            {/* LEGAL LINKS */}
            <div
              className="
                flex flex-wrap items-center
                justify-center gap-x-4 gap-y-3
                sm:gap-x-5
                lg:justify-end lg:gap-x-6
              "
            >
              {legalLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="
                    text-center text-xs
                    text-[#C5CCDF]
                    transition-colors hover:text-white
                    sm:text-sm
                    lg:text-[15px]
                  "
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
        className="
          fixed bottom-5 right-4 z-40
          flex size-10 items-center justify-center
          rounded-full bg-[#293B70]
          text-white shadow-lg
          transition-all duration-200
          hover:bg-[#344477]
          sm:bottom-6 sm:right-6 sm:size-12
          lg:bottom-8 lg:right-8 lg:size-[52px]
        "
      >
        <ArrowUp className="size-5 sm:size-6" />
      </button>
    </footer>
  );
}
