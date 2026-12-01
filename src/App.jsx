
import React, { useEffect, useState } from 'react';
import { NAV } from './navigation';
import { read, write } from './utils';
import { defaultFarmer } from './data.js';
import { applyTranslations, LANGUAGES } from './i18n';
import Dashboard from './pages/Dashboard';
import SoilPage from './pages/SoilAnalysis';
import CropHealth from './pages/CropHealth';
import FarmerAI from './pages/FarmerAI';
import WeatherPage from './pages/Weather';
import MarketPage from './pages/Market';
import SchemesPage from './pages/GovernmentSchemes';
import SoilLibrary from './pages/SoilLibrary';
import ProfilePage from './pages/Profile';
import DiseaseDiagnosis from './pages/DiseaseDiagnosis';
import InputSuggestions from './pages/InputSuggestions';
import Login from './pages/Login';

const MOBILE_NAV = [
  ['home', '⌂', 'Home'],
  ['assistant', '✦', 'AI'],
  ['soil', '▤', 'Soil'],
  ['crops', '♧', 'Crops']
];

const MOBILE_IDS = MOBILE_NAV.map(item => item[0]);

const MORE_NAV = NAV.filter(
  item => !MOBILE_IDS.includes(item[0])
);

function App() {
  const [page, setPage] = useState('home');
  const [dark, setDark] = useState(read('theme', 'light') === 'dark');
  const [farmer, setFarmer] = useState(read('farmer', defaultFarmer));
  const [language, setLanguageState] = useState(
    read('language', read('farmer', defaultFarmer).language || 'en')
  );

  const [authenticated, setAuthenticated] = useState(read('authSession', false));
  const [soil, setSoil] = useState(read('soil', null));
  const [plans, setPlans] = useState(read('plans', []));
  const [diary, setDiary] = useState(read('diary', []));
  const [diagnoses, setDiagnoses] = useState(read('diagnoses', []));
  const [inputPlans, setInputPlans] = useState(read('inputPlans', []));
  const [toast, setToast] = useState('');

  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const setLanguage = (code) => {
    setLanguageState(code);
    write('language', code);
    setFarmer(f => ({ ...f, language: code }));
  };

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    write('theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => write('farmer', farmer), [farmer]);
  useEffect(() => write('soil', soil), [soil]);
  useEffect(() => write('plans', plans), [plans]);
  useEffect(() => write('diary', diary), [diary]);
  useEffect(() => write('diagnoses', diagnoses), [diagnoses]);
  useEffect(() => write('inputPlans', inputPlans), [inputPlans]);
  useEffect(() => write('authSession', authenticated), [authenticated]);

  useEffect(() => {
    document.documentElement.lang =
      language === 'kn' ? 'kn' : language === 'hi' ? 'hi' : 'en';

    const run = () => applyTranslations(document.body, language);

    run();

    const observer = new MutationObserver(run);

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });

    return () => observer.disconnect();
  }, [language, authenticated, page, mobileMenuOpen]);

  // Close mobile menu when switching to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 760) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Close mobile menu using Escape
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const notify = (s) => {
    setToast(s);
    window.setTimeout(() => setToast(''), 3000);
  };

  const nav = (p) => {
    setPage(p);
    setMobileMenuOpen(false);

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const finishLogin = (profile) => {
    setFarmer(profile);
    setLanguage(profile.language || language);
    setAuthenticated(true);
    setPage('home');
    setMobileMenuOpen(false);
  };

  const logout = () => {
    setAuthenticated(false);
    setPage('home');
    setMobileMenuOpen(false);
  };

  if (!authenticated) {
    return (
      <Login
        language={language}
        setLanguage={setLanguage}
        farmer={farmer}
        setFarmer={setFarmer}
        onLogin={finishLogin}
      />
    );
  }

  return (
    <div className="app-shell">

      {/* Desktop Sidebar */}

      <aside className="sidebar">

        <button className="brand" onClick={() => nav('home')}>
          <img
           src={`${import.meta.env.BASE_URL}krishiconnect-logo.png`}
            alt="KrishiConnect Logo"
            className="brand-logo"
          />

          <span>
            <b>KrishiConnect</b>
            <small>FARMER-FIRST SUPPORT</small>
          </span>
        </button>

        <div className="side-caption">YOUR FARM</div>

        {NAV.map(([id, icon, label]) => (
          <button
            key={id}
            className={`side-link ${page === id ? 'active' : ''}`}
            onClick={() => nav(id)}
          >
            <span>{icon}</span>
            {label}

            {id === 'soil' && soil ? (
              <i className="nav-dot" />
            ) : null}
          </button>
        ))}

        <div className="sidebar-bottom">

          <div className="farmer-mini">
            <div className="avatar">
              {(farmer.name || 'F').slice(0, 1).toUpperCase()}
            </div>

            <div>
              <b>{farmer.name || 'Farmer'}</b>
              <small>{farmer.district || 'Add your location'}</small>
            </div>
          </div>

          <button
            className="theme-switch"
            onClick={() => setDark(!dark)}
          >
            {dark ? '☀️ Light appearance' : '☾ Dark appearance'}
          </button>

          <button className="logout-link" onClick={logout}>
            ↪ Logout
          </button>

          <p className="side-foot">
            Connecting Farmers.
            <br />
            Empowering Agriculture.
          </p>

        </div>

      </aside>

      {/* Main Workspace */}

      <main className="main-area">

        <header className="topbar">

          <div>
            <span className="eyebrow">
              KRISHICONNECT / FARMER WORKSPACE
            </span>

            <h1>
              {NAV.find(x => x[0] === page)?.[2] || 'Dashboard'}
            </h1>
          </div>

          <div className="top-actions">

            <span className="location-chip">
              ⌖ {farmer.district || 'Set farm location'}
            </span>

            <label
              className="language-picker"
              title="Choose language"
            >
              🌐

              <select
                aria-label="Language"
                value={language}
                onChange={e => setLanguage(e.target.value)}
              >
                {LANGUAGES.map(l => (
                  <option value={l.code} key={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>
            </label>

            <button
              className="icon-button"
              title="Toggle theme"
              onClick={() => setDark(!dark)}
            >
              {dark ? '☀️' : '🌙'}
            </button>

            <button
              className="profile-chip"
              onClick={() => nav('profile')}
            >
              <span className="avatar small">
                {(farmer.name || 'F').slice(0, 1).toUpperCase()}
              </span>

              <span>{farmer.name || 'Farmer'}</span>
            </button>

          </div>

        </header>

        {/* Page Content */}

        <div className="page-content">

          {page === 'home' && (
            <Dashboard
              farmer={farmer}
              soil={soil}
              plans={plans}
              diary={diary}
              nav={nav}
              language={language}
            />
          )}

          {page === 'assistant' && (
            <FarmerAI
              farmer={farmer}
              soil={soil}
              notify={notify}
              language={language}
            />
          )}

          {page === 'soil' && (
            <SoilPage
              soil={soil}
              setSoil={setSoil}
              farmer={farmer}
              nav={nav}
              notify={notify}
              language={language}
            />
          )}

          {page === 'crops' && (
            <CropHealth
              plans={plans}
              setPlans={setPlans}
              diary={diary}
              setDiary={setDiary}
              notify={notify}
              language={language}
            />
          )}

          {page === 'diagnosis' && (
            <DiseaseDiagnosis
              farmer={farmer}
              diagnoses={diagnoses}
              setDiagnoses={setDiagnoses}
              notify={notify}
              language={language}
            />
          )}

          {page === 'inputs' && (
            <InputSuggestions
              farmer={farmer}
              inputPlans={inputPlans}
              setInputPlans={setInputPlans}
              notify={notify}
              language={language}
            />
          )}

          {page === 'weather' && (
            <WeatherPage
              farmer={farmer}
              language={language}
            />
          )}

          {page === 'market' && (
            <MarketPage
              farmer={farmer}
              language={language}
            />
          )}

          {page === 'schemes' && <SchemesPage />}

          {page === 'soils' && <SoilLibrary />}

          {page === 'profile' && (
            <ProfilePage
              farmer={farmer}
              setFarmer={setFarmer}
              notify={notify}
              setLanguage={setLanguage}
            />
          )}

        </div>

        <footer className="app-footer">
          © 2026 KrishiConnect
          <span>•</span>
          Connecting Farmers. Empowering Agriculture.

          <span className="footer-note">
            Frontend-only application · Browser data stays on this device
          </span>
        </footer>

      </main>

      {/* Mobile Bottom Navigation */}

      <nav className="mobile-nav" aria-label="Mobile navigation">

        {MOBILE_NAV.map(([id, icon, label]) => (
          <button
            key={id}
            className={`mobile-nav-item ${
              page === id && !mobileMenuOpen ? 'active' : ''
            }`}
            onClick={() => nav(id)}
            aria-current={page === id ? 'page' : undefined}
          >
            <span className="mobile-nav-icon" aria-hidden="true">
              {icon}
            </span>

            <span className="mobile-nav-label">
              {label}
            </span>
          </button>
        ))}

        <button
          className={`mobile-nav-item ${
            mobileMenuOpen || !MOBILE_IDS.includes(page)
              ? 'active'
              : ''
          }`}
          onClick={() => setMobileMenuOpen(open => !open)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-more-menu"
        >
          <span className="mobile-nav-icon" aria-hidden="true">
            {mobileMenuOpen ? '×' : '☰'}
          </span>

          <span className="mobile-nav-label">
            More
          </span>
        </button>

      </nav>

      {/* Mobile More Menu */}

      {mobileMenuOpen && (
        <div className="mobile-menu-layer">

          <button
            className="mobile-menu-backdrop"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          />

          <section
            className="mobile-more-menu"
            id="mobile-more-menu"
            aria-label="More services"
          >

            <div className="mobile-menu-handle" />

            <div className="mobile-menu-header">

              <div>
                <span className="eyebrow">KRISHICONNECT</span>
                <h2>More Services</h2>
              </div>

              <button
                className="mobile-menu-close"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                ×
              </button>

            </div>

            <div className="mobile-more-grid">

              {MORE_NAV.map(([id, icon, label]) => (
                <button
                  key={id}
                  className={`mobile-more-item ${
                    page === id ? 'active' : ''
                  }`}
                  onClick={() => nav(id)}
                >
                  <span
                    className="mobile-more-icon"
                    aria-hidden="true"
                  >
                    {icon}
                  </span>

                  <span>{label}</span>
                </button>
              ))}

            </div>

            <button
              className="mobile-logout"
              onClick={logout}
            >
              ↪ Logout
            </button>

          </section>

        </div>
      )}

      {toast && (
        <div className="toast-note">
          ✓ {toast}
        </div>
      )}

    </div>
  );
}

export default App;
