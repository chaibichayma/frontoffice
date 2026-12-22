
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Outlet, useLocation } from 'react-router-dom';

import { MENU_SIDEBAR } from '@/config/menu.config';
import { useMenu } from '@/hooks/use-menu';
import { useIsMobile } from '@/hooks/use-mobile';
import { useSettings } from '@/providers/settings-provider';
import { Container } from '@/components/common/container';

import { Footer } from './components/footer';
import { Header } from './components/header';
import { MainNavbar } from './components/main-navbar';
import { Sidebar } from './components/sidebar';

export function Demo1Layout() {
  const isMobile = useIsMobile();
  const { pathname } = useLocation();

  const { getCurrentItem } = useMenu(pathname);
  const item = getCurrentItem(MENU_SIDEBAR);

  const { settings, setOption } = useSettings();

  // SIDEBAR COLLAPSE
  useEffect(() => {
    const bodyClass = document.body.classList;

    if (settings.layouts.demo1.sidebarCollapse) {
      bodyClass.add('sidebar-collapse');
    } else {
      bodyClass.remove('sidebar-collapse');
    }
  }, [settings.layouts.demo1.sidebarCollapse]);

  // CURRENT LAYOUT
  useEffect(() => {
    setOption('layout', 'demo1');
  }, [setOption]);

  // LAYOUT CLASSES
  useEffect(() => {
    const bodyClass = document.body.classList;

    bodyClass.add('demo1');
    bodyClass.add('layout-initialized');

    return () => {
      bodyClass.remove('demo1');
      bodyClass.remove('sidebar-collapse');
      bodyClass.remove('layout-initialized');
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>{item?.title}</title>
      </Helmet>

      <div className="flex min-h-screen w-full flex-col bg-[#F0F3FA] dark:bg-[#111827]">

        {/* HEADER */}
        <Header />

        {/* MAIN NAVBAR */}
        <MainNavbar />

        {/* SIDEBAR + CONTENT */}
        <div className="flex flex-1 items-stretch bg-[#F0F3FA] dark:bg-[#111827]">

          <Container
            width="fluid"
            className="flex flex-1 min-w-0 items-stretch !px-0 bg-[#F0F3FA] dark:bg-[#111827]"
          >

            {/* SIDEBAR */}
            {!isMobile && <Sidebar />}

            {/* MAIN CONTENT */}
            <div className="flex min-w-0 flex-1 flex-col bg-[#F0F3FA] dark:bg-[#111827]">

              <main
                className="flex-1 min-w-0 bg-[#F0F3FA] dark:bg-[#111827] px-5 py-8 lg:px-10 lg:py-9"
                role="main"
              >
                <Outlet />
              </main>

            </div>

          </Container>
        </div>

        {/* FOOTER */}
        <Footer />

      </div>
    </>
  );
}
