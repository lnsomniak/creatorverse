import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import { useLanguage } from '../context/LanguageContext';

function ViewCreator() {
  const { t } = useLanguage();
  const { id } = useParams();
  const navigate = useNavigate();
  const [creator, setCreator] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCreator = async () => {
      const { data, error } = await supabase
        .from('creators')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error('Error fetching creator:', error);
      } else {
        setCreator(data);
      }
      setLoading(false);
    };

    fetchCreator();
  }, [id]);

  const handleDelete = async () => {
    const confirmDelete = window.confirm(t('confirmDelete'));
    if (confirmDelete) {
      const { error } = await supabase.from('creators').delete().eq('id', id);

      if (error) {
        console.error('Error deleting creator:', error);
        alert('Failed to delete creator.');
      } else {
        navigate('/');
      }
    }
  };

  if (loading) {
    return <div className="loading">{t('loadingCreator')}</div>;
  }

  if (!creator) {
    return (
      <div className="not-found">
        <p>{t('creatorNotFound')}</p>
        <Link to="/">
          <button className="secondary-btn">{t('backToHome')}</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="creator-details">
      {creator.imageURL ? (
        <img src={creator.imageURL} alt={creator.name} />
      ) : (
        <div className="image-placeholder">🎬</div>
      )}
      <h2>{creator.name}</h2>
      {(creator.subscriber_count || creator.video_count) && (
        <div className="stats">
          {creator.subscriber_count && (
            <span>{creator.subscriber_count} {t('subscribers')}</span>
          )}
          {creator.video_count && (
            <span>{creator.video_count} {t('videos')}</span>
          )}
        </div>
      )}
      <p>{creator.description}</p>
      <div className="actions">
        <Link to={`/edit/${creator.id}`}>
          <button>{t('edit')}</button>
        </Link>
        <button onClick={handleDelete} className="delete-btn">
          {t('delete')}
        </button>
        <Link to="/">
          <button className="secondary-btn">{t('backToHome')}</button>
        </Link>
      </div>
    </div>
  );
}

export default ViewCreator;
