import Link from 'next/link';

type Props = { page: string; language: 'it' | 'en' };

export default function LanguageSwitcher({ page, language }: Props) {
  const localPath = page || '/';
  const englishPath = page ? '/en' + page : '/en';
  return (
    <div className="languageSwitcher" aria-label="Select language / Seleziona lingua">
      <Link href={localPath} hrefLang="it" lang="it" aria-current={language === 'it' ? 'page' : undefined}
        className={language === 'it' ? 'languageActive' : ''} title="Italiano">
        IT
      </Link>
      <span aria-hidden="true">/</span>
      <Link href={englishPath} hrefLang="en" lang="en" aria-current={language === 'en' ? 'page' : undefined}
        className={language === 'en' ? 'languageActive' : ''} title="English">
        EN
      </Link>
    </div>
  );
}
