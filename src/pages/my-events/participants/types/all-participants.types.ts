import { ParticipantCardProps } from "../../../../components/common/participant-card";



export interface DirectoryParticipant extends Omit<
  ParticipantCardProps,
  'onMessage' | 'onAppointment'
> {
  id: number;
  seeking: string;
  commonSlotAvailable: boolean;
}

export interface AllParticipantsData {
  title: string;
  totalCount: number;
  pageSize: number;
  participants: DirectoryParticipant[];
}
