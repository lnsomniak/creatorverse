import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../client';
import { useLanguage } from '../context/LanguageContext';
import Card from '../components/Card';
import AboutMe from '../components/AboutMe';

function ShowCreators() {
  const { t } = useLanguage();
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCreators = async () => {
      const { data, error } = await supabase
        .from('creators')
        .select('*')
        .order('id', { ascending: true });

      if (error) {
        console.error('Error fetching creators:', error);
      } else {
        setCreators(data || []);
      }
      setLoading(false);
    };

    fetchCreators();
  }, []);

  if (loading) {
    return <div className="loading">{t('loadingCreators')}</div>;
  }

  return (
    <div>
      <AboutMe />

      <div className="homepage-actions">
        <Link to="/new">
          <button>+ {t('addCreator')}</button>
        </Link>
      </div>

      {creators.length === 0 ? (
        <div className="empty-state">
          <p>{t('noCreators')}</p>
          <p>{t('noCreatorsMessage')}</p>
        </div>
      ) : (
        <div className="creators-grid">
          {creators.map((creator) => (
            <Card key={creator.id} creator={creator} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ShowCreators;
