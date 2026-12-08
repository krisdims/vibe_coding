import React from 'react';
import { BookOpen, Heart, Home, Mail } from 'lucide-react';
import { PageId } from '../types';

interface PageNavigationProps {
  currentPage: Exclude<PageId, 'gate'>;
  onNavigate: (target: Exclude<PageId, 'gate'>) => void;
}

const NAV_ITEMS: { id: Exclude<PageId, 'gate'>; label: string; icon: React.ReactNode }[] = [
  { id: 'intro', label: 'Sambutan', icon: <Home size={14} /> },
  { id: 'album', label: 'Album', icon: <BookOpen size={14} /> },
  { id: 'messages', label: 'Kapsul', icon: <Mail size={14} /> },
  { id: 'closing', label: 'Penutup', icon: <Heart size={14} /> },
];

export const PageNavigation: React.FC<PageNavigationProps> = ({ currentPage, onNavigate }) => {
  return (
    <nav className="hud-bottom-nav" aria-label="Navigasi halaman kenangan">
      {NAV_ITEMS.map((item) => {
        const isActive = item.id === currentPage;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`nav-step-btn ${isActive ? 'active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
            title={item.label}
          >
            {item.icon}
            <span className="nav-step-label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
