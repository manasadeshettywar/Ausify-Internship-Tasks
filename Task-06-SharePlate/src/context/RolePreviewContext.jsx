import { useMemo, useState } from 'react';
import { USER_ROLES } from '../data/platformBlueprint';
import { RolePreviewContext } from './rolePreviewContextValue';

export function RolePreviewProvider({ children }) {
  const [selectedRoleId, setSelectedRoleId] = useState('donor');

  const value = useMemo(() => {
    const selectedRole =
      USER_ROLES.find((role) => role.id === selectedRoleId) ?? USER_ROLES[0];
    return {
      selectedRoleId,
      setSelectedRoleId,
      selectedRole,
    };
  }, [selectedRoleId]);

  return (
    <RolePreviewContext.Provider value={value}>
      {children}
    </RolePreviewContext.Provider>
  );
}
