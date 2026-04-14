import React from 'react';
import { Home, Search, Library } from 'lucide-react';

export function MobileNav({ currentView, setCurrentView }) {
  return (
    <nav className="mobile-navbar">
      <div 
        className={`mobile-nav-item ${currentView === 'home' ? 'active' : ''}`}
        onClick={() => setCurrentView('home')}
      >
        <Home size={24} />
        <span>Home</span>
      </div>
      <div 
        className={`mobile-nav-item ${currentView === 'search' ? 'active' : ''}`}
        onClick={() => setCurrentView('search')}
      >
        <Search size={24} />
        <span>Search</span>
      </div>
      <div 
        className={`mobile-nav-item ${currentView === 'library' ? 'active' : ''}`}
        onClick={() => setCurrentView('library')}
      >
        <Library size={24} />
        <span>Library</span>
      </div>
    </nav>
  );
}
