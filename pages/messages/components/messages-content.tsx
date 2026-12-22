
import { useState } from 'react';


import {
  messageTabs,
  conversations,
  chatMessages,
  senderOptions,
} from '../data/messages.data';

import type { ChatMessage } from '../types/messages.types';
import { MessagingSystem } from '../../../components/common/messagingsystem';

export function MessagesContent() {
  const [messages, setMessages] = useState<ChatMessage[]>(chatMessages);

  const handleSendMessage = (
    conversationId: string,
    content: string,
    sender: string,
  ) => {
    const newMessage: ChatMessage = {
      id: `message-${Date.now()}`,
      conversationId,
      sender: 'me',
      content,
      time: new Date().toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      dateLabel: "Aujourd'hui",
    };

    setMessages((previous) => [...previous, newMessage]);

    console.log('Expéditeur sélectionné :', sender);
  };

  const handleAttachLink = (conversationId: string) => {
    console.log('Partager un lien dans la conversation :', conversationId);
  };

  const handleOpenProfile = (conversation: (typeof conversations)[number]) => {
    console.log('Ouvrir le profil :', conversation);
  };

  return (
    <MessagingSystem
      conversations={conversations}
      messages={messages}
      tabs={messageTabs}
      senderOptions={senderOptions}
      initialConversationId="nina"
      onSendMessage={handleSendMessage}
      onAttachLink={handleAttachLink}
      onOpenProfile={handleOpenProfile}
    />
  );
}
