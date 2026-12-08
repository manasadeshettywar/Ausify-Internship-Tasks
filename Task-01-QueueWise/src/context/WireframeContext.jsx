import { createContext, useContext, useRef, useState } from 'react';
import { DOCTORS, INITIAL_APPOINTMENTS } from '../data/wireframeData.js';

const WireframeContext = createContext(null);

export function WireframeProvider({ children }) {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [patientName, setPatientName] = useState('Aarav Sharma');
  const [selectedDoctorId, setSelectedDoctorId] = useState(DOCTORS[0].id);
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [activeAppointmentId, setActiveAppointmentId] = useState(
    INITIAL_APPOINTMENTS[0].id,
  );
  const [justBookedId, setJustBookedId] = useState(null);
  const screenBodyRef = useRef(null);

  const scrollScreenToTop = () => {
    if (screenBodyRef.current) {
      screenBodyRef.current.scrollTop = 0;
    }
  };

  const navigateTo = (screenId, { clearBanner = true } = {}) => {
    if (clearBanner) {
      setJustBookedId(null);
    }
    setCurrentScreen(screenId);
    scrollScreenToTop();
  };

  const loginWithPhone = (rawPhone) => {
    setPhoneNumber(rawPhone.trim());
    navigateTo('home');
  };

  const selectDoctorAndView = (doctorId) => {
    setSelectedDoctorId(doctorId);
    navigateTo('doctor-details');
  };

  const startBookingForDoctor = (doctorId) => {
    if (doctorId) {
      setSelectedDoctorId(doctorId);
    }
    navigateTo('booking');
  };

  const confirmBooking = ({ doctor, date, time, name, phone, visitFor }) => {
    const nextToken = 16 + appointments.length;
    const serving = Math.max(1, nextToken - 4);
    const waitMinutes = (nextToken - serving) * 6;
    const newId = `apt-${1060 + appointments.length}`;

    const newAppointment = {
      id: newId,
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialization: doctor.specialization,
      hospital: doctor.hospital,
      location: doctor.location.split('•')[0].trim(),
      opdRoom: doctor.opdRoom,
      date,
      time,
      status: 'In Queue',
      queueNumber: nextToken,
      servingNumber: serving,
      estWaitMinutes: waitMinutes,
      patientName: name.trim() || patientName,
      patientPhone: phone.trim() || phoneNumber || '+91 98765 43210',
      visitFor,
    };

    setAppointments((prev) => [newAppointment, ...prev]);
    setActiveAppointmentId(newId);
    setJustBookedId(newId);
    if (name.trim()) {
      setPatientName(name.trim());
    }
    navigateTo('queue', { clearBanner: false });
  };

  const viewQueueForAppointment = (appointmentId) => {
    setActiveAppointmentId(appointmentId);
    navigateTo('queue');
  };

  const advanceQueueSimulation = (appointmentId) => {
    setAppointments((prev) =>
      prev.map((apt) => {
        if (apt.id !== appointmentId) return apt;
        if (apt.servingNumber >= apt.queueNumber) return apt;
        const nextServing = apt.servingNumber + 1;
        const remaining = apt.queueNumber - nextServing;
        let nextStatus = apt.status;
        if (remaining === 0) {
          nextStatus = 'Now Serving';
        } else if (remaining === 1) {
          nextStatus = 'Next Up';
        } else {
          nextStatus = 'In Queue';
        }
        return {
          ...apt,
          servingNumber: nextServing,
          estWaitMinutes: remaining * 6,
          status: nextStatus,
        };
      }),
    );
  };

  const resetWireframe = () => {
    setCurrentScreen('welcome');
    setPhoneNumber('');
    setPatientName('Aarav Sharma');
    setSelectedDoctorId(DOCTORS[0].id);
    setAppointments(INITIAL_APPOINTMENTS);
    setActiveAppointmentId(INITIAL_APPOINTMENTS[0].id);
    setJustBookedId(null);
    scrollScreenToTop();
  };

  const selectedDoctor =
    DOCTORS.find((doc) => doc.id === selectedDoctorId) || DOCTORS[0];

  const activeAppointment =
    appointments.find((apt) => apt.id === activeAppointmentId) ||
    appointments[0];

  return (
    <WireframeContext.Provider
      value={{
        currentScreen,
        phoneNumber,
        patientName,
        selectedDoctor,
        appointments,
        activeAppointment,
        justBookedId,
        screenBodyRef,
        navigateTo,
        loginWithPhone,
        selectDoctorAndView,
        startBookingForDoctor,
        confirmBooking,
        viewQueueForAppointment,
        advanceQueueSimulation,
        resetWireframe,
      }}
    >
      {children}
    </WireframeContext.Provider>
  );
}

export function useWireframe() {
  const ctx = useContext(WireframeContext);
  if (!ctx) {
    throw new Error('useWireframe must be used within a WireframeProvider');
  }
  return ctx;
}
