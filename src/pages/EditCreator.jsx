import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../client';
import { useLanguage } from '../context/LanguageContext';

function EditCreator() {
  const { t } = useLanguage();
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    description: '',
    imageURL: '',
    subscriber_count: '',
    video_count: '',
  });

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
        setFormData({
          name: data.name || '',
          url: data.url || '',
          description: data.description || '',
          imageURL: data.imageURL || '',
          subscriber_count: data.subscriber_count || '',
          video_count: data.video_count || '',
        });
      }
      setLoading(false);
    };

    fetchCreator();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const { error } = await supabase
      .from('creators')
      .update(formData)
      .eq('id', id);

    if (error) {
      console.error('Error updating creator:', error);
      alert('Failed to update creator.');
      setSubmitting(false);
    } else {
      navigate(`/creator/${id}`);
    }
  };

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

  return (
    <div className="form-container">
      <h2>{t('edit')}</h2>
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
          {submitting ? t('loading') : t('save')}
        </button>
      </form>

      <hr />

      <button
        onClick={handleDelete}
        className="delete-btn"
        style={{ width: '100%', marginBottom: '1rem' }}
      >
        {t('delete')}
      </button>

      <Link to="/">
        <button className="secondary-btn" style={{ width: '100%' }}>
          {t('cancel')}
        </button>
      </Link>
    </div>
  );
}

export default EditCreator;
