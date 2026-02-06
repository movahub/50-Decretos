
import React, { useState, useEffect } from 'react';
import { ViewState, Chapter, Decree } from './types';
import { BOOK_TITLE, BOOK_SUBTITLE, CHAPTERS } from './constants';
import BookCover from './components/BookCover';
import TableOfContents from './components/TableOfContents';
import ChapterView from './components/ChapterView';
import Introduction from './components/Introduction';
import Conclusion from './components/Conclusion';
import OracleView from './components/OracleView';
import LoginView from './components/LoginView';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('is_auth') === 'true';
  });

  const [view, setView] = useState<ViewState>(() => {
    if (localStorage.getItem('is_auth') !== 'true') return 'login';
    const savedView = localStorage.getItem('last_view');
    return (savedView as ViewState) || 'cover';
  });
  
  const [currentChapterIndex, setCurrentChapterIndex] = useState(() => {
    const savedChapter = localStorage.getItem('last_chapter');
    return savedChapter ? parseInt(savedChapter, 10) : 0;
  });

  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem('last_view', view);
      localStorage.setItem('last_chapter', currentChapterIndex.toString());
      localStorage.setItem('is_auth', 'true');
    }
  }, [view, currentChapterIndex, isAuthenticated]);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setView('cover');
  };

  const navigateToChapter = (index: number) => {
    setCurrentChapterIndex(index);
    setView('chapter');
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: BOOK_TITLE,
          text: 'Descubra os 50 Decretos Incríveis para Gerar Fartura baseados na Kabbalah!',
          url: window.location.href,
        });
      } catch (err) {
        console.log('Erro ao compartilhar', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copiado para a área de transferência!');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 overflow-x-hidden">
      {/* Navigation Backdrop */}
      <div className="fixed inset-0 bg-[#050b14] -z-10 overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(20,40,80,0.3)_0%,rgba(5,11,20,1)_100%)]"></div>
         {/* Simple Starry background effect */}
         <div className="absolute inset-0 opacity-20 pointer-events-none">
            {[...Array(20)].map((_, i) => (
                <div 
                    key={i} 
                    className="absolute rounded-full bg-white animate-pulse"
                    style={{
                        width: Math.random() * 3 + 'px',
                        height: Math.random() * 3 + 'px',
                        top: Math.random() * 100 + '%',
                        left: Math.random() * 100 + '%',
                        animationDelay: Math.random() * 5 + 's'
                    }}
                ></div>
            ))}
         </div>
      </div>

      <main className="w-full max-w-4xl transition-all duration-700 pb-24">
        {!isAuthenticated ? (
          <LoginView onLogin={handleLogin} />
        ) : (
          <>
            {view === 'cover' && (
              <BookCover 
                title={BOOK_TITLE} 
                subtitle={BOOK_SUBTITLE} 
                onStart={() => setView('intro')} 
              />
            )}

            {view === 'intro' && (
              <Introduction 
                onNext={() => setView('index')} 
                onBack={() => setView('cover')} 
              />
            )}

            {view === 'index' && (
              <TableOfContents 
                chapters={CHAPTERS} 
                onSelect={navigateToChapter} 
                onConclusion={() => setView('conclusion')}
                onOracle={() => setView('oracle')}
              />
            )}

            {view === 'chapter' && (
              <ChapterView 
                chapter={CHAPTERS[currentChapterIndex]} 
                onNext={() => {
                  if (currentChapterIndex < CHAPTERS.length - 1) {
                    setCurrentChapterIndex(prev => prev + 1);
                  } else {
                    setView('conclusion');
                  }
                }}
                onBack={() => setView('index')}
              />
            )}

            {view === 'conclusion' && (
              <Conclusion 
                onRestart={() => setView('cover')} 
                onBack={() => setView('index')}
              />
            )}

            {view === 'oracle' && (
              <OracleView 
                onBack={() => setView('index')}
              />
            )}
          </>
        )}
      </main>

      {/* Persistent Navigation Bar */}
      {isAuthenticated && (
        <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-900/90 backdrop-blur-lg border border-gray-700/50 rounded-full px-6 py-3 flex items-center space-x-6 md:space-x-10 shadow-2xl z-50">
          <button 
            onClick={() => setView('index')}
            className={`transition-colors ${view === 'index' ? 'text-amber-500' : 'text-gray-400 hover:text-white'}`}
            title="Índice"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
          <button 
            onClick={() => setView('cover')}
            className={`transition-colors ${view === 'cover' ? 'text-amber-500' : 'text-gray-400 hover:text-white'}`}
            title="Capa"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
          </button>
          <button 
            onClick={() => setView('oracle')}
            className={`transition-colors ${view === 'oracle' ? 'text-amber-500' : 'text-gray-400 hover:text-amber-300'}`}
            title="Oráculo"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </button>
          <div className="w-px h-6 bg-gray-700/50"></div>
          <button 
            onClick={handleShare}
            className="text-gray-400 hover:text-white transition-colors"
            title="Compartilhar"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
          </button>
        </nav>
      )}
    </div>
  );
};

export default App;
