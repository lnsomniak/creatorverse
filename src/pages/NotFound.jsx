import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Page not found</p>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/">
        <button className="secondary-btn">{t('backToHome')}</button>
      </Link>
    </div>
  );
}

export default NotFound;
