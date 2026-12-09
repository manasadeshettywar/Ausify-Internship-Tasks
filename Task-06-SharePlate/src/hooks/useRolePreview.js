import { useContext } from 'react';
import { RolePreviewContext } from '../context/rolePreviewContextValue';

export function useRolePreview() {
  const ctx = useContext(RolePreviewContext);
  if (!ctx) {
    throw new Error('useRolePreview must be used inside RolePreviewProvider');
  }
  return ctx;
}
