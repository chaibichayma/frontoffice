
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

    return () => {
      bodyClass.remove('sidebar-collapse');
    };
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

      <div
        className="
          flex min-h-dvh w-full min-w-0 max-w-full
          flex-col overflow-x-clip
          bg-[#F0F3FA] dark:bg-[#111827]
        "
      >
        {/* HEADER */}
        <header className="w-full min-w-0 max-w-full shrink-0">
          <Header />
        </header>

        {/* MAIN NAVBAR */}
        <div className="w-full min-w-0 max-w-full shrink-0">
          <MainNavbar />
        </div>

        {/* MAIN CONTENT AREA */}
        <div
          className="
            w-full min-w-0 max-w-full flex-1
            overflow-x-clip
            bg-[#F0F3FA] dark:bg-[#111827]
          "
        >
          {/* CENTERED CONTAINER */}
          <Container
            width="fluid"
            className="
              mx-auto flex w-full min-w-0 max-w-[1350px]
              items-stretch
              !px-3
              sm:!px-5
              md:!px-6
              lg:!px-7
              xl:!px-8
              2xl:!px-10
              bg-[#F0F3FA] dark:bg-[#111827]
            "
          >
            {/* SIDEBAR - DESKTOP */}
            {!isMobile && (
              <div className="hidden w-auto shrink-0 lg:flex">
                <Sidebar />
              </div>
            )}

            {/* PAGE CONTENT */}
            <div
              className="
                flex min-h-0 min-w-0 w-full max-w-full
                flex-1 flex-col
                overflow-x-clip
                bg-[#F0F3FA] dark:bg-[#111827]
              "
            >
              <main
                role="main"
                className="
                  min-h-0 min-w-0 w-full max-w-full flex-1
                  overflow-x-clip
                  bg-[#F0F3FA] dark:bg-[#111827]
                  px-2 py-5
                  sm:px-3 sm:py-6
                  md:px-4 md:py-7
                  lg:px-5 lg:py-8
                  xl:px-6 xl:py-9
                  2xl:px-7
                "
              >
                <Outlet />
              </main>
            </div>
          </Container>
        </div>

        {/* FOOTER */}
        <div className="w-full min-w-0 max-w-full shrink-0">
          <Footer />
        </div>
      </div>
    </>
  );
}
