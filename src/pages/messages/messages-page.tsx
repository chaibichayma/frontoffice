
import { PageHeader } from '../../components/common/pageheader';
import { MessagesContent } from './components/messages-content';

export function MessagesPage() {
  return (
    <div className="w-full min-w-0 space-y-6">
      <PageHeader
        title="Messagerie"
        description="Vos échanges personnels, et la boîte partagée de Sahel Agri Coop, lue par ses administrateurs."
      />

      <MessagesContent />
    </div>
  );
}
