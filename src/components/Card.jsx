import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

function Card({ creator }) {
  const { t } = useLanguage();

  return (
    <div className="card">
      {creator.imageURL ? (
        <img src={creator.imageURL} alt={creator.name} />
      ) : (
        <div className="image-placeholder">🎬</div>
      )}
      <h3>{creator.name}</h3>
      <p>{creator.description}</p>
      {(creator.subscriber_count || creator.video_count) && (
        <div className="card-stats">
          {creator.subscriber_count && (
            <span>{creator.subscriber_count} {t('subscribers')}</span>
          )}
          {creator.video_count && (
            <span>{creator.video_count} {t('videos')}</span>
          )}
        </div>
      )}
      <div className="card-actions">
        <Link to={`/creator/${creator.id}`}>{t('view')}</Link>
        <Link to={`/edit/${creator.id}`}>{t('edit')}</Link>
      </div>
    </div>
  );
}

export default Card;
