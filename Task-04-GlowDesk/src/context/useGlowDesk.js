import { useContext } from 'react';
import { GlowDeskContext } from './glowDeskContextObj';

export function useGlowDesk() {
  const ctx = useContext(GlowDeskContext);
  if (!ctx) {
    throw new Error('useGlowDesk must be used inside GlowDeskProvider');
  }
  return ctx;
}
