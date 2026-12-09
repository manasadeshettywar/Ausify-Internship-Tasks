import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DONATION_STATUSES,
  INITIAL_ACTIVITY_LOG,
  INITIAL_DONATIONS,
  INITIAL_NGOS,
  INITIAL_VOLUNTEERS,
} from '../data/initialPlatformData';
import { deriveAreaFromAddress, toInputDateTime } from '../utils/dateTime';
import { SharePlateContext } from './sharePlateContextValue';

const STORAGE_KEY = 'shareplate_platform_state_v2';

function loadInitialState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        Array.isArray(parsed.donations) &&
        Array.isArray(parsed.ngos) &&
        Array.isArray(parsed.volunteers)
      ) {
        return {
          donations: parsed.donations,
          ngos: parsed.ngos,
          volunteers: parsed.volunteers,
          activityLog: Array.isArray(parsed.activityLog) ? parsed.activityLog : INITIAL_ACTIVITY_LOG,
          activeDonorName: parsed.activeDonorName || 'Saffron Leaf Bistro',
          activeNgoId: parsed.activeNgoId || parsed.ngos[0]?.id || 'ngo-1',
          activeVolunteerId: parsed.activeVolunteerId || parsed.volunteers[0]?.id || 'vol-1',
        };
      }
    }
  } catch {
    // Fall back to initial sample state if storage is unavailable or malformed.
  }

  return {
    donations: INITIAL_DONATIONS,
    ngos: INITIAL_NGOS,
    volunteers: INITIAL_VOLUNTEERS,
    activityLog: INITIAL_ACTIVITY_LOG,
    activeDonorName: 'Saffron Leaf Bistro',
    activeNgoId: INITIAL_NGOS[0].id,
    activeVolunteerId: INITIAL_VOLUNTEERS[0].id,
  };
}

export function SharePlateProvider({ children }) {
  const [state, setState] = useState(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly.
    }
  }, [state]);

  const appendActivity = useCallback((prevLog, actorRole, actorName, action, tone = 'sage') => {
    const entry = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: toInputDateTime(),
      actorRole,
      actorName,
      action,
      tone,
    };
    return [entry, ...prevLog].slice(0, 40);
  }, []);

  const setActiveDonorName = useCallback((donorName) => {
    setState((prev) => ({ ...prev, activeDonorName: donorName }));
  }, []);

  const setActiveNgoId = useCallback((ngoId) => {
    setState((prev) => ({ ...prev, activeNgoId: ngoId }));
  }, []);

  const setActiveVolunteerId = useCallback((volunteerId) => {
    setState((prev) => ({ ...prev, activeVolunteerId: volunteerId }));
  }, []);

  const createDonation = useCallback(
    (payload) => {
      const now = toInputDateTime();
      const donorName = (payload.donorName || state.activeDonorName).trim();
      const newDonation = {
        id: `don-${Date.now().toString().slice(-5)}`,
        foodName: payload.foodName.trim(),
        category: payload.category,
        quantity: payload.quantity.trim(),
        preparationTime: payload.preparationTime,
        expiryTime: payload.expiryTime,
        pickupAddress: payload.pickupAddress.trim(),
        locationArea: deriveAreaFromAddress(payload.pickupAddress),
        description: payload.description.trim(),
        donorName,
        status: DONATION_STATUSES.AVAILABLE,
        acceptedByNgoId: null,
        acceptedByNgoName: null,
        deliveryAddress: null,
        assignedVolunteerId: null,
        assignedVolunteerName: null,
        createdAt: now,
        updatedAt: now,
      };

      setState((prev) => ({
        ...prev,
        donations: [newDonation, ...prev.donations],
        activityLog: appendActivity(
          prev.activityLog,
          'Donor',
          donorName,
          `Published surplus listing "${newDonation.foodName}" (${newDonation.quantity}).`,
          'forest',
        ),
      }));

      return newDonation;
    },
    [appendActivity, state.activeDonorName],
  );

  const updateDonation = useCallback(
    (donationId, updates) => {
      let updatedRecord = null;
      let blockedReason = null;

      setState((prev) => {
        const target = prev.donations.find((d) => d.id === donationId);
        if (!target) {
          blockedReason = 'Donation record not found.';
          return prev;
        }
        if (target.status !== DONATION_STATUSES.AVAILABLE) {
          blockedReason = `Only ${DONATION_STATUSES.AVAILABLE} donations can be edited.`;
          return prev;
        }

        const now = toInputDateTime();
        updatedRecord = {
          ...target,
          foodName: updates.foodName.trim(),
          category: updates.category,
          quantity: updates.quantity.trim(),
          preparationTime: updates.preparationTime,
          expiryTime: updates.expiryTime,
          pickupAddress: updates.pickupAddress.trim(),
          locationArea: deriveAreaFromAddress(updates.pickupAddress),
          description: updates.description.trim(),
          updatedAt: now,
        };

        return {
          ...prev,
          donations: prev.donations.map((item) => (item.id === donationId ? updatedRecord : item)),
          activityLog: appendActivity(
            prev.activityLog,
            'Donor',
            target.donorName,
            `Updated details for "${updatedRecord.foodName}".`,
            'sage',
          ),
        };
      });

      return { ok: !blockedReason, error: blockedReason, donation: updatedRecord };
    },
    [appendActivity],
  );

  const cancelDonation = useCallback(
    (donationId, actorRole = 'Donor') => {
      let blockedReason = null;

      setState((prev) => {
        const target = prev.donations.find((d) => d.id === donationId);
        if (!target) {
          blockedReason = 'Donation record not found.';
          return prev;
        }
        const canCancel =
          actorRole === 'Admin'
            ? target.status !== DONATION_STATUSES.DELIVERED &&
              target.status !== DONATION_STATUSES.CANCELLED
            : target.status === DONATION_STATUSES.AVAILABLE;

        if (!canCancel) {
          blockedReason = 'This donation can no longer be cancelled because pickup is underway or completed.';
          return prev;
        }

        const now = toInputDateTime();
        return {
          ...prev,
          donations: prev.donations.map((item) =>
            item.id === donationId
              ? { ...item, status: DONATION_STATUSES.CANCELLED, updatedAt: now }
              : item,
          ),
          activityLog: appendActivity(
            prev.activityLog,
            actorRole,
            actorRole === 'Admin' ? 'Platform Admin' : target.donorName,
            `Cancelled donation "${target.foodName}".`,
            'neutral',
          ),
        };
      });

      return { ok: !blockedReason, error: blockedReason };
    },
    [appendActivity],
  );

  const acceptDonationByNgo = useCallback(
    (donationId, ngoId) => {
      let blockedReason = null;

      setState((prev) => {
        const donation = prev.donations.find((d) => d.id === donationId);
        const ngo = prev.ngos.find((n) => n.id === (ngoId || prev.activeNgoId));
        if (!donation) {
          blockedReason = 'Donation listing was not found.';
          return prev;
        }
        if (donation.status !== DONATION_STATUSES.AVAILABLE) {
          blockedReason = 'This donation has already been claimed or closed.';
          return prev;
        }
        if (!ngo) {
          blockedReason = 'Select an active NGO organization first.';
          return prev;
        }

        const matchingVolunteer =
          prev.volunteers.find(
            (v) =>
              v.status === 'Active' &&
              v.area.toLowerCase().includes(donation.locationArea.toLowerCase()),
          ) || prev.volunteers.find((v) => v.status === 'Active');

        const nextStatus = matchingVolunteer
          ? DONATION_STATUSES.ASSIGNED
          : DONATION_STATUSES.ACCEPTED;

        const now = toInputDateTime();

        return {
          ...prev,
          donations: prev.donations.map((item) =>
            item.id === donationId
              ? {
                  ...item,
                  status: nextStatus,
                  acceptedByNgoId: ngo.id,
                  acceptedByNgoName: ngo.name,
                  deliveryAddress: ngo.address,
                  assignedVolunteerId: matchingVolunteer ? matchingVolunteer.id : null,
                  assignedVolunteerName: matchingVolunteer ? matchingVolunteer.name : null,
                  updatedAt: now,
                }
              : item,
          ),
          ngos: prev.ngos.map((n) =>
            n.id === ngo.id ? { ...n, totalAccepted: n.totalAccepted + 1 } : n,
          ),
          activityLog: appendActivity(
            prev.activityLog,
            'NGO',
            ngo.name,
            matchingVolunteer
              ? `Accepted "${donation.foodName}" — pickup assigned to ${matchingVolunteer.name}.`
              : `Accepted "${donation.foodName}" — awaiting volunteer assignment.`,
            'forest',
          ),
        };
      });

      return { ok: !blockedReason, error: blockedReason };
    },
    [appendActivity],
  );

  const claimPickupTask = useCallback(
    (donationId, volunteerId) => {
      let blockedReason = null;

      setState((prev) => {
        const donation = prev.donations.find((d) => d.id === donationId);
        const volunteer = prev.volunteers.find(
          (v) => v.id === (volunteerId || prev.activeVolunteerId),
        );
        if (!donation || !volunteer) {
          blockedReason = 'Task or volunteer record not found.';
          return prev;
        }
        if (donation.status !== DONATION_STATUSES.ACCEPTED) {
          blockedReason = 'Only accepted tasks awaiting a courier can be claimed.';
          return prev;
        }

        const now = toInputDateTime();
        return {
          ...prev,
          donations: prev.donations.map((item) =>
            item.id === donationId
              ? {
                  ...item,
                  status: DONATION_STATUSES.ASSIGNED,
                  assignedVolunteerId: volunteer.id,
                  assignedVolunteerName: volunteer.name,
                  updatedAt: now,
                }
              : item,
          ),
          activityLog: appendActivity(
            prev.activityLog,
            'Volunteer',
            volunteer.name,
            `Claimed pickup task for "${donation.foodName}".`,
            'orange',
          ),
        };
      });

      return { ok: !blockedReason, error: blockedReason };
    },
    [appendActivity],
  );

  const updateTaskStatus = useCallback(
    (donationId, nextStatus, actorRole = 'Volunteer') => {
      let blockedReason = null;

      setState((prev) => {
        const donation = prev.donations.find((d) => d.id === donationId);
        if (!donation) {
          blockedReason = 'Task not found.';
          return prev;
        }

        const validTransitions = {
          [DONATION_STATUSES.ASSIGNED]: [DONATION_STATUSES.PICKED_UP],
          [DONATION_STATUSES.PICKED_UP]: [DONATION_STATUSES.DELIVERED],
        };

        if (!validTransitions[donation.status]?.includes(nextStatus)) {
          blockedReason = `Cannot move status from ${donation.status} to ${nextStatus}.`;
          return prev;
        }

        const now = toInputDateTime();
        const volunteerId = donation.assignedVolunteerId;
        const volunteerName = donation.assignedVolunteerName || 'Volunteer';

        return {
          ...prev,
          donations: prev.donations.map((item) =>
            item.id === donationId ? { ...item, status: nextStatus, updatedAt: now } : item,
          ),
          volunteers:
            nextStatus === DONATION_STATUSES.DELIVERED && volunteerId
              ? prev.volunteers.map((v) =>
                  v.id === volunteerId ? { ...v, completedCount: v.completedCount + 1 } : v,
                )
              : prev.volunteers,
          activityLog: appendActivity(
            prev.activityLog,
            actorRole,
            volunteerName,
            nextStatus === DONATION_STATUSES.DELIVERED
              ? `Delivered "${donation.foodName}" to ${donation.acceptedByNgoName}.`
              : `Picked up "${donation.foodName}" from ${donation.donorName}.`,
            nextStatus === DONATION_STATUSES.DELIVERED ? 'sage' : 'orange',
          ),
        };
      });

      return { ok: !blockedReason, error: blockedReason };
    },
    [appendActivity],
  );

  const assignVolunteerAdmin = useCallback(
    (donationId, volunteerId) => {
      let blockedReason = null;

      setState((prev) => {
        const donation = prev.donations.find((d) => d.id === donationId);
        const volunteer = prev.volunteers.find((v) => v.id === volunteerId);
        if (!donation || !volunteer) {
          blockedReason = 'Donation or volunteer could not be located.';
          return prev;
        }
        if (
          donation.status !== DONATION_STATUSES.ACCEPTED &&
          donation.status !== DONATION_STATUSES.ASSIGNED
        ) {
          blockedReason = 'Volunteers can only be assigned to Accepted or Assigned donations.';
          return prev;
        }

        const now = toInputDateTime();
        return {
          ...prev,
          donations: prev.donations.map((item) =>
            item.id === donationId
              ? {
                  ...item,
                  status: DONATION_STATUSES.ASSIGNED,
                  assignedVolunteerId: volunteer.id,
                  assignedVolunteerName: volunteer.name,
                  updatedAt: now,
                }
              : item,
          ),
          activityLog: appendActivity(
            prev.activityLog,
            'Admin',
            'Platform Admin',
            `Assigned ${volunteer.name} to deliver "${donation.foodName}".`,
            'sage',
          ),
        };
      });

      return { ok: !blockedReason, error: blockedReason };
    },
    [appendActivity],
  );

  const addNgo = useCallback(
    (payload) => {
      const newNgo = {
        id: `ngo-${Date.now().toString().slice(-4)}`,
        name: payload.name.trim(),
        area: payload.area.trim(),
        address: payload.address.trim(),
        contactPerson: payload.contactPerson.trim(),
        phone: payload.phone.trim(),
        capacity: payload.capacity.trim() || '100 meals/day',
        status: 'Verified',
        totalAccepted: 0,
      };
      setState((prev) => ({
        ...prev,
        ngos: [newNgo, ...prev.ngos],
        activityLog: appendActivity(
          prev.activityLog,
          'Admin',
          'Platform Admin',
          `Registered NGO partner "${newNgo.name}" (${newNgo.area}).`,
          'forest',
        ),
      }));
      return newNgo;
    },
    [appendActivity],
  );

  const toggleNgoStatus = useCallback(
    (ngoId) => {
      setState((prev) => {
        const target = prev.ngos.find((n) => n.id === ngoId);
        if (!target) return prev;
        const nextStatus = target.status === 'Verified' ? 'Paused' : 'Verified';
        return {
          ...prev,
          ngos: prev.ngos.map((n) => (n.id === ngoId ? { ...n, status: nextStatus } : n)),
          activityLog: appendActivity(
            prev.activityLog,
            'Admin',
            'Platform Admin',
            `Set NGO "${target.name}" status to ${nextStatus}.`,
            'neutral',
          ),
        };
      });
    },
    [appendActivity],
  );

  const addVolunteer = useCallback(
    (payload) => {
      const newVol = {
        id: `vol-${Date.now().toString().slice(-4)}`,
        name: payload.name.trim(),
        area: payload.area.trim(),
        vehicle: payload.vehicle.trim(),
        phone: payload.phone.trim(),
        status: 'Active',
        completedCount: 0,
      };
      setState((prev) => ({
        ...prev,
        volunteers: [newVol, ...prev.volunteers],
        activityLog: appendActivity(
          prev.activityLog,
          'Admin',
          'Platform Admin',
          `Onboarded volunteer courier "${newVol.name}" (${newVol.area}).`,
          'forest',
        ),
      }));
      return newVol;
    },
    [appendActivity],
  );

  const toggleVolunteerStatus = useCallback(
    (volunteerId) => {
      setState((prev) => {
        const target = prev.volunteers.find((v) => v.id === volunteerId);
        if (!target) return prev;
        const nextStatus = target.status === 'Active' ? 'Offline' : 'Active';
        return {
          ...prev,
          volunteers: prev.volunteers.map((v) =>
            v.id === volunteerId ? { ...v, status: nextStatus } : v,
          ),
          activityLog: appendActivity(
            prev.activityLog,
            'Admin',
            'Platform Admin',
            `Updated volunteer "${target.name}" availability to ${nextStatus}.`,
            'neutral',
          ),
        };
      });
    },
    [appendActivity],
  );

  const value = useMemo(
    () => ({
      ...state,
      setActiveDonorName,
      setActiveNgoId,
      setActiveVolunteerId,
      createDonation,
      updateDonation,
      cancelDonation,
      acceptDonationByNgo,
      claimPickupTask,
      updateTaskStatus,
      assignVolunteerAdmin,
      addNgo,
      toggleNgoStatus,
      addVolunteer,
      toggleVolunteerStatus,
    }),
    [
      state,
      setActiveDonorName,
      setActiveNgoId,
      setActiveVolunteerId,
      createDonation,
      updateDonation,
      cancelDonation,
      acceptDonationByNgo,
      claimPickupTask,
      updateTaskStatus,
      assignVolunteerAdmin,
      addNgo,
      toggleNgoStatus,
      addVolunteer,
      toggleVolunteerStatus,
    ],
  );

  return <SharePlateContext.Provider value={value}>{children}</SharePlateContext.Provider>;
}
