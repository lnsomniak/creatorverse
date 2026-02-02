import { useLanguage } from '../context/LanguageContext';

function LanguageToggle() {
  const { cycleLanguage, currentLanguageName, nextLanguageName } = useLanguage();

  return (
    <button
      className="language-toggle"
      onClick={cycleLanguage}
      title={`Switch to ${nextLanguageName}`}
    >
      {currentLanguageName}
    </button>
  );
}

export default LanguageToggle;
