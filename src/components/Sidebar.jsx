import React from 'react';
import { Home, Search, Library, PlusSquare, Heart, Music } from 'lucide-react';

const SidebarLink = ({ icon: Icon, label, active, onClick }) => (
  <div 
    className={`sidebar-link ${active ? 'active' : ''}`}
    onClick={onClick}
  >
    <Icon size={24} />
    <span>{label}</span>
  </div>
);

export function Sidebar({ currentView, setCurrentView, playlists, onCreatePlaylist }) {
  return (
    <aside className="sidebar" style={{ gridArea: 'sidebar' }}>
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Library size={20} />
        </div>
        <h1 style={{ fontSize: '24px', fontWeight: 900, letterSpacing: '-1px' }}>PlayMusic</h1>
      </div>

      <nav className="sidebar-nav">
        <SidebarLink 
          icon={Home} 
          label="Home" 
          active={currentView === 'home'} 
          onClick={() => setCurrentView('home')} 
        />
        <SidebarLink 
          icon={Search} 
          label="Search" 
          active={currentView === 'search'} 
          onClick={() => setCurrentView('search')} 
        />
        <SidebarLink 
          icon={Library} 
          label="Your Library" 
          active={currentView === 'library'} 
          onClick={() => setCurrentView('library')} 
        />
      </nav>

      <div className="sidebar-section">
        <div className="sidebar-item" onClick={onCreatePlaylist}>
          <div className="sidebar-item-box">
            <PlusSquare size={16} />
          </div>
          <span style={{ fontWeight: 700, fontSize: '14px' }}>Create Playlist</span>
        </div>
        <div className="sidebar-item" onClick={() => setCurrentView('liked')}>
          <div className="sidebar-item-box" style={{ background: 'linear-gradient(135deg, #450aef 0%, #c4efd9 100%)' }}>
            <Heart size={16} style={{ color: 'white' }} fill={currentView === 'liked' ? 'currentColor' : 'none'} />
          </div>
          <span style={{ fontWeight: 700, fontSize: '14px' }}>Liked Songs</span>
        </div>
      </div>

      <div className="sidebar-section scrollbar-custom" style={{ overflowY: 'auto', flex: 1 }}>
        <div className="px-6 mb-2">
          <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Your Playlists</p>
        </div>
        {playlists.map(p => (
          <div 
            key={p.id} 
            className={`sidebar-link ${currentView === `playlist:${p.id}` ? 'active' : ''}`}
            onClick={() => setCurrentView(`playlist:${p.id}`)}
          >
            <Music size={20} />
            <span className="text-ellipsis">{p.name}</span>
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <span className="footer-link">Cookies</span>
        <span className="footer-link">Privacy</span>
      </div>
    </aside>
  );
}
