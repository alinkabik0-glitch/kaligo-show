import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ShowsPage } from './pages/ShowsPage';
import { ShowDetailsPage } from './pages/ShowDetailsPage';
import { WelcomeZonePage } from './pages/WelcomeZonePage';
import { CalculatorPage } from './pages/CalculatorPage';
import { ProfilePage } from './pages/ProfilePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ContactsPage } from './pages/ContactsPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col justify-between relative overflow-x-hidden">
        <div className="aurora-blob fixed -top-20 -left-24 w-[650px] h-[650px] rounded-full z-0" />
        <div className="aurora-blob fixed top-[35%] -right-32 w-[600px] h-[600px] rounded-full z-0" />
        <div className="aurora-blob fixed -bottom-24 left-[15%] w-[650px] h-[650px] rounded-full z-0" />

        <Header />

        <main className="flex-1 relative z-10">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shows" element={<ShowsPage />} />
            <Route path="/shows/:id" element={<ShowDetailsPage />} />
            <Route path="/welcome" element={<WelcomeZonePage />} />
            <Route path="/calculator" element={<CalculatorPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="*" element={<NotFoundPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;