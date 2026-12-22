import {
  UserRound,
  Sparkles,
  Bell,
  Handshake,
  X,
  UsersRound,
  CalendarDays,
  CircleCheck,
} from 'lucide-react';

import type {
  NotificationItem,
  NotificationGroup,
} from '../types/notifications.types';

export const notificationTabs = [
  {
    value: 'activity',
    label: 'Mon activité',
    count: 3,
    icon: UserRound,
  },
  {
    value: 'news',
    label: 'Nouveautés',
    count: 1,
    icon: Sparkles,
  },
];

export const notifications: NotificationItem[] = [
  {
    id: '1',
    category: 'activity',
    title: (
      <>
        Dans 15 minutes : rendez-vous en ligne avec{' '}
        <strong>Chuck Berri</strong>. <strong>Rejoindre</strong>
      </>
    ),
    time: '13:45',
    source: 'Forum Agroalimentaire Méditerranée',
    icon: Bell,
    tone: 'danger',
    unread: true,
    group: "AUJOURD’HUI",
  },
  {
    id: '2',
    category: 'activity',
    title: (
      <>
        <strong>Billie Holiday</strong> vous propose un rendez-vous le samedi
        14 novembre à 16 h 30.
      </>
    ),
    time: '10:02',
    source: 'Forum Agroalimentaire Méditerranée',
    icon: Handshake,
    tone: 'danger',
    unread: true,
    group: "AUJOURD’HUI",
  },
  {
    id: '3',
    category: 'activity',
    title: (
      <>
        <strong>Muddy Waterz</strong> a annulé votre rendez-vous de 15 h 30 :
        « empêchement de dernière minute ».
      </>
    ),
    time: '09:30',
    source: 'Forum Agroalimentaire Méditerranée',
    icon: X,
    tone: 'danger',
    group: "AUJOURD’HUI",
  },
  {
    id: '4',
    category: 'activity',
    title: (
      <>
        <strong>Bessie Smyth</strong> demande à rejoindre Sahel Agri Coop.
      </>
    ),
    time: '09:12',
    source: 'Ma structure',
    icon: UsersRound,
    tone: 'primary',
    unread: true,
    group: "AUJOURD’HUI",
  },
  {
    id: '5',
    category: 'news',
    title: (
      <>
        Demain, <strong>5 rendez-vous au Forum</strong> : le premier à 9 h 30
        avec Nina Simon, table 8.
      </>
    ),
    time: '18:00',
    source: 'Récapitulatif de la veille',
    icon: CalendarDays,
    tone: 'danger',
    group: 'HIER',
  },
  {
    id: '6',
    category: 'news',
    title: (
      <>
        Votre participation au <strong>Forum Agroalimentaire Méditerranée</strong>{' '}
        est acceptée. Le catalogue des participants est ouvert.
      </>
    ),
    time: '11:40',
    source: 'Événements de réseautage',
    icon: CircleCheck,
    tone: 'success',
    group: 'HIER',
  },
  {
    id: '7',
    category: 'activity',
    title: (
      <>
        <strong>Ella Fitzgerald</strong> a confirmé votre rendez-vous du
        14 novembre à 10 h 30.
      </>
    ),
    time: '17:20',
    source: 'Forum Agroalimentaire Méditerranée',
    icon: CalendarDays,
    tone: 'danger',
    unread: true,
    group: 'HIER',
  },
  {
    id: '8',
    category: 'news',
    title: (
      <>
        Votre stage <strong>« Analyse de marché, filière oléicole »</strong>{' '}
        n’a pas été validé : précisez la durée et le mode de candidature.
      </>
    ),
    time: '11:05',
    source: 'Publications',
    icon: X,
    tone: 'warning',
    group: 'HIER',
  },
];

export const notificationGroups: NotificationGroup[] = [
  {
    label: "AUJOURD’HUI",
    items: notifications.filter(
      (notification) => notification.group === "AUJOURD’HUI",
    ),
  },
  {
    label: 'HIER',
    items: notifications.filter(
      (notification) => notification.group === 'HIER',
    ),
  },
];