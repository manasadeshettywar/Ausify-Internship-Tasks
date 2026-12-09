import { useContext } from 'react';
import { SharePlateContext } from '../context/sharePlateContextValue';

export function useSharePlate() {
  const ctx = useContext(SharePlateContext);
  if (!ctx) {
    throw new Error('useSharePlate must be used inside SharePlateProvider');
  }
  return ctx;
}
