import PageLoader from './components/common/PageLoader';
import Layout from './components/layout/Layout';
import { useNavigation } from './hooks/useNavigation';
import { useSeo } from './hooks/useSeo';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  const { route, navigate } = useNavigation();
  useSeo(route);

  return (
    <>
      <PageLoader />
      <Layout currentRoute={route} onNavigate={navigate}>
        <AppRoutes route={route} onNavigate={navigate} />
      </Layout>
    </>
  );
}
