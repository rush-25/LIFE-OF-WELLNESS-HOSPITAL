import { useCallback, useEffect, useState } from 'react';
import Layout from './components/Layout';
import PageLoader from './components/PageLoader';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import DoctorsPage from './pages/DoctorsPage';
import FacilitiesPage from './pages/FacilitiesPage';
import HomePage from './pages/HomePage';
import NewsPage from './pages/NewsPage';
import PatientStoriesPage from './pages/PatientStoriesPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ServicesOverviewPage from './pages/ServicesOverviewPage';
import { RoutePath } from './types/hospital';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Life of Wellness Hospital',
  '/about': 'About Us – Life of Wellness Hospital',
  '/services': 'Services – Life of Wellness Hospital',
  '/services/opd': 'Outpatient Department (OPD) – Life of Wellness Hospital',
  '/services/kidney-dialysis': 'Kidney Dialysis – Life of Wellness Hospital',
  '/services/cardiology': 'Cardiology & Bypass Heart Surgery – Life of Wellness Hospital',
  '/services/dental': 'Dental Department – Life of Wellness Hospital',
  '/services/diagnostics': 'Diagnostic Services – Life of Wellness Hospital',
  '/services/emergency': 'Emergency Care – Life of Wellness Hospital',
  '/services/counselling': 'Counselling & Support – Life of Wellness Hospital',
  '/doctors': 'Doctors – Life of Wellness Hospital',
  '/facilities': 'Facilities – Life of Wellness Hospital',
  '/patient-stories': 'Patient Stories – Life of Wellness Hospital',
  '/news': 'News & Health Insights – Life of Wellness Hospital',
  '/contact': 'Contact Us – Life of Wellness Hospital',
  '/privacy-policy': 'Privacy Policy – Life of Wellness Hospital',
};

function parseHashToRoute(): RoutePath {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/') return '/';
  return raw as RoutePath;
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(() => parseHashToRoute());

  const navigate = useCallback((nextRoute: RoutePath) => {
    setRoute(nextRoute);
    const targetHash = nextRoute === '/' ? '' : `#${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onHashChange);
    };
  }, []);

  useEffect(() => {
    if (route.startsWith('/doctors/')) {
      document.title = 'Doctor Profile | Life of Wellness Hospital';
    } else if (route.startsWith('/news/')) {
      document.title = 'Health Insight Article | Life of Wellness Hospital';
    } else {
      document.title = PAGE_TITLES[route] || PAGE_TITLES['/'];
    }
  }, [route]);

  const renderPage = () => {
    if (route === '/') return <HomePage onNavigate={navigate} />;
    if (route === '/about') return <AboutPage onNavigate={navigate} />;
    if (route === '/services') return <ServicesOverviewPage onNavigate={navigate} />;
    if (route === '/services/opd') return <ServiceDetailPage slug="opd" onNavigate={navigate} />;
    if (route === '/services/kidney-dialysis')
      return <ServiceDetailPage slug="kidney-dialysis" onNavigate={navigate} />;
    if (route === '/services/cardiology') return <ServiceDetailPage slug="cardiology" onNavigate={navigate} />;
    if (route === '/services/dental') return <ServiceDetailPage slug="dental" onNavigate={navigate} />;
    if (route === '/services/diagnostics') return <ServiceDetailPage slug="diagnostics" onNavigate={navigate} />;
    if (route === '/services/emergency') return <ServiceDetailPage slug="emergency" onNavigate={navigate} />;
    if (route === '/services/counselling') return <ServiceDetailPage slug="counselling" onNavigate={navigate} />;
    if (route === '/doctors') return <DoctorsPage onNavigate={navigate} />;
    if (route.startsWith('/doctors/')) {
      return <DoctorsPage selectedSlug={route.replace('/doctors/', '')} onNavigate={navigate} />;
    }
    if (route === '/facilities') return <FacilitiesPage onNavigate={navigate} />;
    if (route === '/patient-stories') return <PatientStoriesPage onNavigate={navigate} />;
    if (route === '/news') return <NewsPage onNavigate={navigate} />;
    if (route.startsWith('/news/')) {
      return <NewsPage selectedSlug={route.replace('/news/', '')} onNavigate={navigate} />;
    }
    if (route === '/contact') return <ContactPage onNavigate={navigate} />;
    if (route === '/privacy-policy') return <PrivacyPolicyPage onNavigate={navigate} />;
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <>
      <PageLoader />
      <Layout currentRoute={route} onNavigate={navigate}>
        {renderPage()}
      </Layout>
    </>
  );
}
