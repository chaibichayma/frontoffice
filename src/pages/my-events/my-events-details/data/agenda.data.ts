import type { AgendaData } from '../types/agenda.types';

export const agendaData: AgendaData = {
  title: 'Mon agenda de rendez-vous',
  description:
    'Un seul agenda, en salle et en ligne : vous ne pouvez être qu’à un rendez-vous à la fois.',
  bookedSlots: 5,
  totalSlots: 21,

  days: [
    {
      id: 'day-1',
      title: 'Samedi 14 novembre',
      slots: [
        { id: 'd1-1', time: '09 h 00' },
        {
          id: 'd1-2',
          time: '09 h 30',
          appointment: {
            name: 'Nina Simon',
            organization: 'Indépendante',
            mode: 'in-person',
            status: 'confirmed',
            table: 8,
          },
        },
        { id: 'd1-3', time: '10 h 00' },
        {
          id: 'd1-4',
          time: '10 h 30',
          appointment: {
            name: 'Ella Fitzgerald',
            organization: 'Indépendante',
            mode: 'in-person',
            status: 'confirmed',
            table: 12,
          },
        },
        { id: 'd1-5', time: '11 h 00' },
        { id: 'd1-6', time: '11 h 30' },
        { id: 'd1-7', time: '12 h 00' },
        {
          id: 'd1-break',
          time: '12 h 30',
          breakLabel: 'Pause déjeuner · 12 h 30 – 14 h 00',
        },
        {
          id: 'd1-8',
          time: '14 h 00',
          appointment: {
            name: 'C..',
            organization: 'O..',
            mode: 'online',
            status: 'confirmed',
            meetingTime: '14 h 00',
          },
        },
        {
          id: 'd1-9',
          time: '14 h 30',
          appointment: {
            name: 'Billie Holiday',
            organization: 'Consorzio Agrumi Etna',
            mode: 'in-person',
            status: 'pending',
            table: 0,
          },
        },
        { id: 'd1-10', time: '15 h 00',
          appointment: {
            name: 'Etta Jamès',
            organization: 'Delta Foods',
            mode: 'in-person',
            status: 'confirmed',
            table: 21,
          },
        },
        { id: 'd1-11', time: '15 h 30' },
        { id: 'd1-12', time: '16 h 00' },
      ],
    },
    {
      id: 'day-2',
      title: 'Dimanche 15 novembre',
      slots: [
        { id: 'd2-1', time: '09 h 00' },
        { id: 'd2-2', time: '09 h 30' },
        { id: 'd2-3', time: '10 h 00' },
        { id: 'd2-4', time: '10 h 30' },
        { id: 'd2-5', time: '11 h 00' },
        { id: 'd2-6', time: '11 h 30' },
        { id: 'd2-7', time: '12 h 00' },
        { id: 'd2-8', time: '14 h 00' },
        { id: 'd2-9', time: '14 h 30' },
      ],
    },
  ],
};