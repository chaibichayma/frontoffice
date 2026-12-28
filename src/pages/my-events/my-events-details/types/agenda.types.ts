export type AppointmentMode = 'in-person' | 'online';

export type AppointmentStatus = 'confirmed' | 'pending';

export interface AgendaAppointment {
  name: string;
  organization: string;
  mode: AppointmentMode;
  status: AppointmentStatus;
  table?: number;
  meetingTime?: string;
}

export interface AgendaSlot {
  id: string;
  time: string;
  appointment?: AgendaAppointment;
  breakLabel?: string;
}

export interface AgendaDay {
  id: string;
  title: string;
  slots: AgendaSlot[];
}

export interface AgendaData {
  title: string;
  description: string;
  bookedSlots: number;
  totalSlots: number;
  days: AgendaDay[];
}