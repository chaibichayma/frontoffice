
export interface NextAppointment {
  id: number;
  name: string;
  description: string;
  avatar?: string;
  initials?: string;
  detailLabel: string;
}

export interface MySpaceData {
  confirmedAppointments: number;
  pendingAppointments: number;
  availableSlots: number;
  nextAppointment: NextAppointment;
}
