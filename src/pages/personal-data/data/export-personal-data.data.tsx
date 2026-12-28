import { Download } from 'lucide-react';

import type { ExportPersonalDataData } from '../types/export-personal-data.types';

export const exportPersonalDataData: ExportPersonalDataData = {
  title: 'Exporter mes données',

  description:
    'Un fichier ZIP lisible (JSON et CSV) avec tout ce que vous avez saisi et reçu sur BCD. Le lien de téléchargement vous est envoyé par email, valable 7 jours.',

  lastExport: {
    title: 'Dernier export : 2 septembre 2026',
    description: 'Lien expiré',
    icon: <Download size={22} />,
  },

  footerMessage: 'Prêt en quelques minutes.',

  buttonLabel: "Préparer l’export",
};