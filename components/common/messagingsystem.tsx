
import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';

import {
  UserRound,
  Building2,
  Link as LinkIcon,
  Send,
  CircleUserRound,
} from 'lucide-react';

import { cn } from '@/lib/utils';

import { CategoryTabs } from './categorytabs';
import type { CategoryTabItem } from './categorytabs';

import { AppSearch } from './appsearch';
import { AppButton } from './appbutton';

// TYPES
type MessageCategory = 'personal' | 'organization';

interface Conversation {
  id: string;
  name: string;
  category: MessageCategory;
  lastMessage: string;
  time: string;
  unreadCount?: number;
  avatar?: string;
  subtitle?: string;
  online?: boolean;
  isOrganization?: boolean;
}

interface ChatMessage {
  id: string;
  conversationId: string;
  sender: 'me' | 'them';
  content: string;
  time: string;
  dateLabel?: string;
}

interface SenderOption {
  value: string;
  label: string;
}

interface MessagingSystemProps {
  conversations: Conversation[];
  messages: ChatMessage[];
  tabs: CategoryTabItem[];
  senderOptions?: SenderOption[];
  initialConversationId?: string;

  onSendMessage?: (
    conversationId: string,
    content: string,
    sender: string,
  ) => void;

  onAttachLink?: (conversationId: string) => void;
  onOpenProfile?: (conversation: Conversation) => void;

  className?: string;
}

export function MessagingSystem({
  conversations,
  messages,
  tabs,
  senderOptions = [],
  initialConversationId,
  onSendMessage,
  onAttachLink,
  onOpenProfile,
  className,
}: MessagingSystemProps) {
  const [activeCategory, setActiveCategory] = useState<string>(
    tabs[0]?.value ?? '',
  );

  const [activeConversationId, setActiveConversationId] = useState(
    initialConversationId ?? '',
  );

  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState('');

  const [selectedSender, setSelectedSender] = useState(
    senderOptions[0]?.value ?? '',
  );

  // FILTER CONVERSATIONS
  const filteredConversations = useMemo(
    () =>
      conversations.filter(
        (conversation) =>
          conversation.category === activeCategory &&
          conversation.name
            .toLowerCase()
            .includes(search.toLowerCase()),
      ),
    [conversations, activeCategory, search],
  );

  // ACTIVE CONVERSATION
  const activeConversation =
    filteredConversations.find(
      (conversation) => conversation.id === activeConversationId,
    ) ?? filteredConversations[0];

  // ACTIVE MESSAGES
  const activeMessages = activeConversation
    ? messages.filter(
        (message) =>
          message.conversationId === activeConversation.id,
      )
    : [];

  // CHANGE CATEGORY
  const handleCategoryChange = (value: string) => {
    setActiveCategory(value);
    setSearch('');

    const firstConversation = conversations.find(
      (conversation) => conversation.category === value,
    );

    setActiveConversationId(firstConversation?.id ?? '');
  };

  // SEND MESSAGE
  const handleSend = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const content = draft.trim();

    if (!content || !activeConversation) return;

    onSendMessage?.(
      activeConversation.id,
      content,
      selectedSender,
    );

    setDraft('');
  };

  return (
    <section
      className={cn(
        'grid w-full min-w-0 overflow-hidden',
        'grid-cols-1 lg:grid-cols-[minmax(300px,36%)_minmax(0,1fr)]',
        'h-[750px] max-h-[85vh] min-h-[550px]',
        'rounded-2xl border border-[#DCE3EF]',
        'bg-white dark:border-gray-700 dark:bg-[#1F2937]',
        className,
      )}
    >
      {/* LEFT: CONVERSATIONS */}
      <aside className="flex min-h-0 min-w-0 flex-col border-b border-[#E5E7EB] dark:border-gray-700 lg:border-b-0 lg:border-r">

        {/* CATEGORY TABS */}
        <div className="border-b border-[#E5E7EB] p-3 dark:border-gray-700">
          <CategoryTabs
            items={tabs}
            value={activeCategory}
            onChange={handleCategoryChange}
            fullWidth
          />
        </div>

        {/* SEARCH */}
        <div className="border-b border-[#E5E7EB] p-3 dark:border-gray-700">
          <AppSearch
            value={search}
            onChange={setSearch}
            placeholder="Rechercher un nom"
            className="!min-h-[56px]"
          />
        </div>

        {/* CONVERSATION LIST */}
        <div className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-2">
          {filteredConversations.map((conversation) => {
            const isActive =
              activeConversation?.id === conversation.id;

            return (
              <button
                key={conversation.id}
                type="button"
                onClick={() =>
                  setActiveConversationId(conversation.id)
                }
                className={cn(
                  'flex w-full min-w-0 items-center gap-3 rounded-xl p-3 sm:p-4 text-left',
                  'transition-colors',
                  isActive
                    ? 'bg-[#EAF1FA] dark:bg-gray-700'
                    : 'hover:bg-[#F0F3FA] dark:hover:bg-gray-800',
                )}
              >
                {/* AVATAR */}
                <div className="flex size-12 sm:size-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E9EDF5] text-[#52617D] dark:bg-gray-600 dark:text-white">
                  {conversation.avatar ? (
                    <img
                      src={conversation.avatar}
                      alt={conversation.name}
                      className="size-full object-cover"
                    />
                  ) : conversation.isOrganization ? (
                    <Building2 size={27} />
                  ) : (
                    <UserRound size={28} />
                  )}
                </div>

                {/* DETAILS */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-lg sm:text-xl font-bold text-[#293B70] dark:text-white">
                      {conversation.name}
                    </span>

                    <span className="shrink-0 text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
                      {conversation.time}
                    </span>
                  </div>

                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        'truncate text-base sm:text-lg',
                        conversation.unreadCount
                          ? 'font-semibold text-[#344054] dark:text-gray-200'
                          : 'font-medium text-[#64748B] dark:text-gray-400',
                      )}
                    >
                      {conversation.lastMessage}
                    </span>

                    {!!conversation.unreadCount && (
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#258675] text-sm font-bold text-white">
                        {conversation.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}

          {filteredConversations.length === 0 && (
            <p className="p-5 text-center text-lg font-semibold text-[#64748B] dark:text-gray-400">
              Aucune conversation trouvée.
            </p>
          )}
        </div>
      </aside>

      {/* RIGHT: CHAT */}
      <div className="flex min-h-0 min-w-0 flex-col">
        {activeConversation ? (
          <>
            {/* CHAT HEADER */}
            <header className="flex min-h-[84px] shrink-0 items-center justify-between gap-3 border-b border-[#E5E7EB] px-4 py-3 dark:border-gray-700 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-12 sm:size-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E9EDF5] text-[#52617D] dark:bg-gray-600 dark:text-white">
                  {activeConversation.avatar ? (
                    <img
                      src={activeConversation.avatar}
                      alt={activeConversation.name}
                      className="size-full object-cover"
                    />
                  ) : (
                    <UserRound size={28} />
                  )}
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-xl sm:text-2xl font-bold text-[#293B70] dark:text-white">
                    {activeConversation.name}
                  </h3>

                  <p className="truncate text-base sm:text-lg font-medium text-[#64748B] dark:text-gray-400">
                    {activeConversation.subtitle}
                    {activeConversation.subtitle && ' · '}

                    <span
                      className={
                        activeConversation.online
                          ? 'font-bold text-[#168267]'
                          : 'font-semibold'
                      }
                    >
                      {activeConversation.online
                        ? '● En ligne'
                        : 'Hors ligne'}
                    </span>
                  </p>
                </div>
              </div>

              <AppButton
                variant="outline"
                size="md"
                icon={<CircleUserRound size={24} />}
                onClick={() => onOpenProfile?.(activeConversation)}
                className="shrink-0 !px-3"
              />
            </header>

            {/* CHAT MESSAGES */}
            <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto bg-[#F7F8FC] p-4 dark:bg-[#111827] sm:p-5">
              {activeMessages.map((message, index) => (
                <div key={message.id}>
                  {message.dateLabel &&
                    (index === 0 ||
                      activeMessages[index - 1]?.dateLabel !==
                        message.dateLabel) && (
                      <div className="mb-5 flex justify-center">
                        <span className="rounded-full bg-[#E9EDF5] px-5 py-2.5 text-base sm:text-lg font-bold text-[#52617D] dark:bg-gray-700 dark:text-gray-200">
                          {message.dateLabel}
                        </span>
                      </div>
                    )}

                  <div
                    className={cn(
                      'flex w-full',
                      message.sender === 'me'
                        ? 'justify-end'
                        : 'justify-start',
                    )}
                  >
                    <div
                      className={cn(
                        'max-w-[85%] rounded-2xl px-4 py-4 sm:px-5 sm:py-4 sm:max-w-[75%]',
                        message.sender === 'me'
                          ? 'rounded-br-sm bg-[#29346F] text-white'
                          : 'rounded-bl-sm border border-[#E1E6F0] bg-white text-[#344054] dark:border-gray-700 dark:bg-[#1F2937] dark:text-gray-100',
                      )}
                    >
                      <p className="whitespace-pre-wrap break-words text-lg sm:text-xl font-medium leading-relaxed">
                        {message.content}
                      </p>

                      <p
                        className={cn(
                          'mt-3 text-right text-sm sm:text-base font-semibold',
                          message.sender === 'me'
                            ? 'text-white/80'
                            : 'text-[#64748B] dark:text-gray-400',
                        )}
                      >
                        {message.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {activeMessages.length === 0 && (
                <p className="m-auto text-center text-lg font-semibold text-[#64748B] dark:text-gray-400">
                  Aucun message dans cette conversation.
                </p>
              )}
            </div>

            {/* SENDER */}
            {senderOptions.length > 0 && (
              <div className="flex shrink-0 items-center gap-3 border-t border-[#E5E7EB] px-4 py-3 dark:border-gray-700">
                <label
                  htmlFor="message-sender"
                  className="shrink-0 text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400"
                >
                  Écrire
                </label>

                <select
                  id="message-sender"
                  value={selectedSender}
                  onChange={(event) =>
                    setSelectedSender(event.target.value)
                  }
                  className="h-12 sm:h-14 min-w-0 flex-1 rounded-lg border border-[#C8CED9] bg-white px-3 text-base sm:text-lg font-semibold text-[#344054] outline-none dark:border-gray-700 dark:bg-[#1F2937] dark:text-white"
                >
                  {senderOptions.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* MESSAGE COMPOSER */}
            <form
              onSubmit={handleSend}
              className="shrink-0 border-t border-[#E5E7EB] p-3 dark:border-gray-700 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <textarea
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder={`Écrire à ${activeConversation.name}...`}
                  rows={1}
                  className={cn(
                    'min-h-[58px] min-w-0 flex-1 resize-y rounded-xl',
                    'border border-[#C8CED9] bg-white px-4 py-3',
                    'text-lg sm:text-xl font-semibold text-[#344054]',
                    'placeholder:text-lg placeholder:font-medium placeholder:text-[#7B8494]',
                    'outline-none focus:border-[#29346F] focus:ring-2 focus:ring-[#29346F]/10',
                    'dark:border-gray-700 dark:bg-[#1F2937] dark:text-white',
                  )}
                />

                <AppButton
                  type="button"
                  variant="outline"
                  size="md"
                  icon={<LinkIcon size={24} />}
                  onClick={() =>
                    onAttachLink?.(activeConversation.id)
                  }
                  className="shrink-0 !px-3"
                />

                <AppButton
                  type="submit"
                  size="md"
                  icon={<Send size={24} />}
                  disabled={!draft.trim()}
                  className="shrink-0 !px-4"
                />
              </div>

              <p className="mt-3 px-1 text-base sm:text-lg font-medium leading-relaxed text-[#64748B] dark:text-gray-400">
                Texte et liens seulement, pas de pièce jointe :
                partagez un lien vers vos documents.
              </p>
            </form>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center p-6 text-center text-lg font-semibold text-[#64748B] dark:text-gray-400">
            Sélectionnez une conversation pour afficher les messages.
          </div>
        )}
      </div>
    </section>
  );
}
