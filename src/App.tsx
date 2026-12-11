import { useEffect } from 'react';
import PageLoader from './components/common/PageLoader';
import Layout from './components/layout/Layout';
import { useNavigation } from './hooks/useNavigation';
import AppRoutes from './routes/AppRoutes';
import { resolvePageTitle } from './routes/routeConfig';

export default function App() {
  const { route, navigate } = useNavigation();

  useEffect(() => {
    document.title = resolvePageTitle(route);
  }, [route]);

  return (
    <>
      <PageLoader />
      <Layout currentRoute={route} onNavigate={navigate}>
        <AppRoutes route={route} onNavigate={navigate} />
      </Layout>
    </>
  );
}
