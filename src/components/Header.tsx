import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { User, Sun, Moon, Flag } from 'lucide-react';
import { motion } from 'framer-motion';
import { AuthModal } from './AuthModal';
import { useTranslation } from 'react-i18next';

export const Header: React.FC = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuHover, setMenuHover] = useState(false);
  const navigate = useNavigate();
  const { i18n, t } = useTranslation();
  const [theme, setTheme] = useState<string>(document.documentElement.classList.contains('dark') ? 'dark' : 'light');

  React.useEffect(() => {
    const auth = localStorage.getItem('auth');
    if (auth) {
      const { userId } = JSON.parse(auth);
      // Fetch vendor profile from Supabase
      (async () => {
        const { data } = await supabase
          .from('vendors')
          .select('*')
          .eq('id', userId)
          .single();
        if (data) setUser(data);
      })();
    } else {
      setUser(null);
    }
  }, [showAuthModal]);

  useEffect(() => {
    let timeout;
    if (!menuHover && menuOpen) {
      timeout = setTimeout(() => setMenuOpen(false), 400); // 400ms delay before closing
    }
    return () => clearTimeout(timeout);
  }, [menuHover, menuOpen]);

  const currentLang = i18n.language?.startsWith('fr') ? 'fr' : 'en';
  const toggleLanguage = () => {
    const next = currentLang === 'en' ? 'fr' : 'en';
    i18n.changeLanguage(next);
  };

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    if (next === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', next);
  };

  return (
    <>
      <header className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <motion.h1 
                whileHover={{ scale: 1.05 }}
                className="text-2xl font-bold text-[#0B7285] cursor-pointer"
                onClick={() => navigate('/')}
              >
                GDOLO
              </motion.h1>
            </div>

            {/* Right controls: language, theme, account */}
            <div className="flex items-center gap-4">
              {/* Language Switcher */}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
                aria-label="Toggle language"
                title={currentLang === 'en' ? 'English' : 'Français'}
              >
                <Flag size={16} className="text-[#0B7285]" />
                <span>{currentLang === 'en' ? 'English' : 'Français'}</span>
              </button>
              {/* Theme Switcher */}
              <button
                onClick={toggleTheme}
                className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
                aria-label="Toggle theme"
                title={theme === 'light' ? 'Light' : 'Dark'}
              >
                {theme === 'light' ? <Sun size={16} className="text-yellow-500" /> : <Moon size={16} className="text-blue-300" />}
                <span>{theme === 'light' ? 'Light' : 'Dark'}</span>
              </button>

              {user ? (
              <div
                className="relative"
                onMouseEnter={() => { setMenuOpen(true); setMenuHover(true); }}
                onMouseLeave={() => setMenuHover(false)}
              >
                {/* User Icon or Person Button */}
                <img
                  src={user.images && user.images[0] ? user.images[0] : 'https://randomuser.me/api/portraits/lego/1.jpg'}
                  alt={user.full_name}
                  className="w-10 h-10 rounded-full border-2 border-[#0B7285] cursor-pointer"
                />
                 
                {/* Animated Menu Popup */}
                <div
                  className={`absolute right-0 mt-2 w-40 bg-white dark:bg-gray-900 rounded-lg shadow-lg transition-opacity duration-400 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                  style={{ transition: 'opacity 0.4s' }}
                  onMouseEnter={() => setMenuHover(true)}
                  onMouseLeave={() => setMenuHover(false)}
                >
                  <button
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                    onClick={() => window.location.href = '/dashboard'}
                  >
                    {t('visitProfile')}
                  </button>
                  <button
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                    onClick={() => {
                      localStorage.removeItem('auth');
                      window.location.reload();
                    }}
                  >
                    {t('logOut')}
                  </button>
                </div>
              </div>
              ) : (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowAuthModal(true)}
                className="flex items-center gap-2 text-gray-700 dark:text-gray-200 hover:text-[#0B7285] transition-colors"
              >
                <User size={20} />
                <span className="hidden sm:inline text-sm font-medium">
                  {t('ctaCreateAccount')}
                </span>
                <span className="sm:hidden text-sm font-medium">{t('account')}</span>
              </motion.button>
              )}
            </div>
          </div>
        </div>
      </header>

      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </>
  );
};