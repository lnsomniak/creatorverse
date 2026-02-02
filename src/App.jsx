import { useRoutes, Link } from 'react-router-dom';
import { useLanguage } from './context/LanguageContext';
import ShowCreators from './pages/ShowCreators';
import ViewCreator from './pages/ViewCreator';
import EditCreator from './pages/EditCreator';
import AddCreator from './pages/AddCreator';
import NotFound from './pages/NotFound';
import LanguageToggle from './components/LanguageToggle';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

function App() {
  const { t } = useLanguage();

  const routes = useRoutes([
    { path: '/', element: <ShowCreators /> },
    { path: '/creator/:id', element: <ViewCreator /> },
    { path: '/edit/:id', element: <EditCreator /> },
    { path: '/new', element: <AddCreator /> },
    { path: '*', element: <NotFound /> },
  ]);

  return (
    <ErrorBoundary>
      <div className="App">
        <header>
          <Link to="/" className="header-link">
            <h1>{t('siteTitle')}</h1>
          </Link>
          <div className="header-right">
            <LanguageToggle />
          </div>
        </header>
        <main>{routes}</main>
      </div>
    </ErrorBoundary>
  );
}

export default App;
