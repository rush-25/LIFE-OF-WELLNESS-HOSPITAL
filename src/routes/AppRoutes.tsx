import AboutPage from '../features/about/pages/AboutPage';
import ContactPage from '../features/contact/pages/ContactPage';
import DoctorsPage from '../features/doctors/pages/DoctorsPage';
import FacilitiesPage from '../features/facilities/pages/FacilitiesPage';
import HomePage from '../features/home/pages/HomePage';
import NewsPage from '../features/news/pages/NewsPage';
import PatientStoriesPage from '../features/patient-stories/pages/PatientStoriesPage';
import PrivacyPolicyPage from '../features/privacy-policy/pages/PrivacyPolicyPage';
import ServiceDetailPage from '../features/services/pages/ServiceDetailPage';
import ServicesOverviewPage from '../features/services/pages/ServicesOverviewPage';
import { RoutePath } from '../types/navigation';

export default function AppRoutes({
  route,
  onNavigate,
}: {
  route: RoutePath;
  onNavigate: (nextRoute: RoutePath) => void;
}) {
  if (route === '/') return <HomePage onNavigate={onNavigate} />;
  if (route === '/about') return <AboutPage onNavigate={onNavigate} />;
  if (route === '/services') return <ServicesOverviewPage onNavigate={onNavigate} />;
  if (route === '/services/opd') return <ServiceDetailPage slug="opd" onNavigate={onNavigate} />;
  if (route === '/services/kidney-dialysis') return <ServiceDetailPage slug="kidney-dialysis" onNavigate={onNavigate} />;
  if (route === '/services/cardiology') return <ServiceDetailPage slug="cardiology" onNavigate={onNavigate} />;
  if (route === '/services/dental') return <ServiceDetailPage slug="dental" onNavigate={onNavigate} />;
  if (route === '/services/diagnostics') return <ServiceDetailPage slug="diagnostics" onNavigate={onNavigate} />;
  if (route === '/services/emergency') return <ServiceDetailPage slug="emergency" onNavigate={onNavigate} />;
  if (route === '/services/counselling') return <ServiceDetailPage slug="counselling" onNavigate={onNavigate} />;
  if (route === '/doctors') return <DoctorsPage onNavigate={onNavigate} />;
  if (route.startsWith('/doctors/')) {
    return <DoctorsPage selectedSlug={route.replace('/doctors/', '')} onNavigate={onNavigate} />;
  }
  if (route === '/facilities') return <FacilitiesPage onNavigate={onNavigate} />;
  if (route === '/patient-stories') return <PatientStoriesPage onNavigate={onNavigate} />;
  if (route === '/news') return <NewsPage onNavigate={onNavigate} />;
  if (route.startsWith('/news/')) {
    return <NewsPage selectedSlug={route.replace('/news/', '')} onNavigate={onNavigate} />;
  }
  if (route === '/contact') return <ContactPage onNavigate={onNavigate} />;
  if (route === '/privacy-policy') return <PrivacyPolicyPage onNavigate={onNavigate} />;
  return <HomePage onNavigate={onNavigate} />;
}
