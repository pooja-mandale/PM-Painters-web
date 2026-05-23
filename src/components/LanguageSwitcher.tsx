import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, ChevronDown } from 'lucide-react';

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    i18n.changeLanguage(e.target.value);
  };

  // Extract base language code (e.g., 'en' from 'en-US')
  const currentLang = i18n.language ? i18n.language.split('-')[0] : 'en';

  return (
    <div className="relative inline-flex items-center">
      <Globe className="absolute left-3 w-4 h-4 text-purple-600 pointer-events-none" />
      <select 
        value={currentLang} 
        onChange={handleLanguageChange}
        className="appearance-none bg-white/95 border border-purple-100 text-purple-900 rounded-full pl-9 pr-8 py-1.5 text-xs font-bold uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-purple-500/25 transition-all duration-300 cursor-pointer hover:border-purple-300 shadow-sm hover:shadow-md"
      >
        <option value="en" className="text-slate-800 bg-white">EN</option>
        <option value="hi" className="text-slate-800 bg-white">HI</option>
        <option value="mr" className="text-slate-800 bg-white">MR</option>
      </select>
      <ChevronDown className="absolute right-3.5 w-3.5 h-3.5 text-purple-600 pointer-events-none" />
    </div>
  );
};

export default LanguageSwitcher;