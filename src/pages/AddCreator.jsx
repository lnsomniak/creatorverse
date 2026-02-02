import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; 
import { useLanguage } from '../context/LanguageContext';
import { supabase } from '../client'; 

function AddCreator() {
  const { t } = useLanguage();
  const navigate = useNavigate(); 
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    description: '',
    imageURL: '',
    subscriber_count: '',
    video_count: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const { error } = await supabase
        .from('creators')
        .insert([formData]);

      if (error) throw error;

      navigate('/');
    } catch (error) {
      console.error('Error adding creator:', error.message);
      alert(t('errorAddingCreator') || 'Failed to add creator.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      <h2>{t('addCreator')}</h2>
      <form onSubmit={handleSubmit}>
        <label>
          {t('name')} *
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder={t('namePlaceholder')}
            required
          />
        </label>

        <label>
          {t('url')} *
          <input
            type="url"
            name="url"
            value={formData.url}
            onChange={handleChange}
            placeholder={t('urlPlaceholder')}
            required
          />
        </label>

        <label>
          {t('description')} *
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder={t('descriptionPlaceholder')}
            required
          />
        </label>

        <label>
          {t('imageUrl')}
          <input
            type="url"
            name="imageURL"
            value={formData.imageURL}
            onChange={handleChange}
            placeholder={t('imageUrlPlaceholder')}
          />
        </label>

        <div className="form-row">
          <label>
            {t('subscriberCount')}
            <input
              type="text"
              name="subscriber_count"
              value={formData.subscriber_count}
              onChange={handleChange}
              placeholder={t('subscriberPlaceholder')}
            />
          </label>

          <label>
            {t('videoCount')}
            <input
              type="text"
              name="video_count"
              value={formData.video_count}
              onChange={handleChange}
              placeholder={t('videoPlaceholder')}
            />
          </label>
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? t('loading') : t('addCreator')}
        </button>
      </form>

      <hr />

      <Link to="/">
        <button className="secondary-btn" style={{ width: '100%' }}>
          {t('cancel')}
        </button>
      </Link>
    </div>
  );
}

export default AddCreator;