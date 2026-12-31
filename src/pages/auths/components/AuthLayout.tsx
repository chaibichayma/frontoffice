import type { ReactNode } from 'react';

const LOGO = '/media/logo-bcd.png';
const ILLUSTRATION = '/media/bcd-events.jpeg';

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="min-h-screen w-full bg-[#EAF2F8] dark:bg-[#111827]">
    <div className="grid min-h-screen w-full grid-cols-1 bg-[#EAF2F8] dark:bg-[#111827] lg:grid-cols-[1.35fr_1fr]">
        {/* LEFT SIDE */}
        <section className="relative flex min-h-[300px] flex-col overflow-hidden px-6 py-7 sm:px-10 sm:py-10 lg:min-h-screen lg:px-12 lg:py-12">
          <div className="flex items-center gap-3">
            <img
              src={LOGO}
              alt="UTSS"
              className="size-30 object-contain sm:size-30"
            />

            <div className="flex flex-col gap-1">
  <p className="text-2xl font-extrabold tracking-wide text-[#1E3A5F] dark:text-white sm:text-3xl">
    BCD
  </p>

  <p className="text-sm font-semibold tracking-wide text-[#34749C] dark:text-blue-400 sm:text-base">
    Gestion des événements
  </p>
</div>
          </div>

          

          <div className="mt-7 flex flex-1 items-end justify-center lg:mt-0">
            <img
              src={ILLUSTRATION}
              alt="Programmes de développement et projets solidaires"
              className="max-h-[520px] w-full max-w-[650px] object-contain"
            />
          </div>

          <div className="absolute bottom-0 left-0 h-3 w-1/2 bg-[#285B43]" />
        </section>

        {/* RIGHT SIDE */}
        <section className="flex min-h-[600px] items-center justify-center px-5 py-10 sm:px-10 lg:min-h-screen">
          <div className="w-full max-w-[440px]">
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}