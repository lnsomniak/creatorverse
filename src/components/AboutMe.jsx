import { useLanguage } from '../context/LanguageContext';

function AboutMe() {
  const { t } = useLanguage();

  return (
    <section className="about-me">
      <h2>{t('aboutMeTitle')}</h2>
      <p>{t('aboutMeContent')}</p>
    </section>
  );
}

export default AboutMe;
