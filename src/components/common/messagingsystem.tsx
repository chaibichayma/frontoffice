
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
        'h-[700px] max-h-[85vh] min-h-[560px]',
        'rounded-2xl border border-[#DCE3EF]',
        'bg-white',
        'dark:border-gray-700 dark:bg-[#1F2937]',
        className,
      )}
    >
      {/* LEFT: CONVERSATIONS */}
      <aside className="flex min-h-0 min-w-0 flex-col border-b border-[#E1E6F0] dark:border-gray-700 lg:border-b-0 lg:border-r">

        {/* CATEGORY TABS */}
        <div className="shrink-0 border-b border-[#E1E6F0] p-3.5 dark:border-gray-700">
          <CategoryTabs
            items={tabs}
            value={activeCategory}
            onChange={handleCategoryChange}
            fullWidth
          />
        </div>

        {/* SEARCH */}
        <div className="shrink-0 border-b border-[#E1E6F0] p-3.5 dark:border-gray-700">
          <AppSearch
            value={search}
            onChange={setSearch}
            placeholder="Rechercher un nom"
            className="!min-h-[48px] sm:!min-h-[60px]"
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
                  'flex w-full min-w-0 items-center gap-3',
                  'rounded-xl p-3 sm:p-3.5 text-left',
                  'transition-colors duration-200',
                  isActive
                    ? 'bg-[#EAF1FA] dark:bg-gray-700'
                    : 'hover:bg-[#F4F6FA] dark:hover:bg-gray-800',
                )}
              >
                {/* AVATAR */}
                <div className="flex size-11 sm:size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E9EDF5] text-[#64748B] dark:bg-gray-600 dark:text-white">
                  {conversation.avatar ? (
                    <img
                      src={conversation.avatar}
                      alt={conversation.name}
                      className="size-full object-cover"
                    />
                  ) : conversation.isOrganization ? (
                    <Building2 size={23} strokeWidth={1.8} />
                  ) : (
                    <UserRound size={25} strokeWidth={1.8} />
                  )}
                </div>

                {/* DETAILS */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-base sm:text-lg font-semibold text-[#202B45] dark:text-white">
                      {conversation.name}
                    </span>

                    <span className="shrink-0 text-sm sm:text-base font-normal text-[#64748B] dark:text-gray-400">
                      {conversation.time}
                    </span>
                  </div>

                  <div className="mt-0.5 flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        'truncate text-sm sm:text-base',
                        conversation.unreadCount
                          ? 'font-semibold text-[#344054] dark:text-gray-200'
                          : 'font-normal text-[#64748B] dark:text-gray-400',
                      )}
                    >
                      {conversation.lastMessage}
                    </span>

                    {!!conversation.unreadCount && (
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#258675] text-xs font-semibold text-white">
                        {conversation.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}

          {filteredConversations.length === 0 && (
            <p className="p-5 text-center text-sm sm:text-base font-normal text-[#64748B] dark:text-gray-400">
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
            <header className="flex min-h-[76px] shrink-0 items-center justify-between gap-3 border-b border-[#E1E6F0] px-4 py-3 dark:border-gray-700 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-11 sm:size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E9EDF5] text-[#64748B] dark:bg-gray-600 dark:text-white">
                  {activeConversation.avatar ? (
                    <img
                      src={activeConversation.avatar}
                      alt={activeConversation.name}
                      className="size-full object-cover"
                    />
                  ) : (
                    <UserRound size={25} strokeWidth={1.8} />
                  )}
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-base sm:text-lg font-semibold text-[#202B45] dark:text-white">
                    {activeConversation.name}
                  </h3>

                  <p className="truncate text-sm sm:text-base font-normal text-[#64748B] dark:text-gray-400">
                    {activeConversation.subtitle}
                    {activeConversation.subtitle && ' · '}

                    <span
                      className={
                        activeConversation.online
                          ? 'font-semibold text-[#168267]'
                          : 'font-normal text-[#64748B] dark:text-gray-400'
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
                icon={<CircleUserRound size={21} strokeWidth={1.7} />}
                onClick={() => onOpenProfile?.(activeConversation)}
                className="size-11 shrink-0 !px-2"
              />
            </header>

            {/* CHAT MESSAGES */}
            <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto bg-[#F7F8FC] p-4 dark:bg-[#111827] sm:p-5">
              {activeMessages.map((message, index) => (
                <div key={message.id}>
                  {message.dateLabel &&
                    (index === 0 ||
                      activeMessages[index - 1]?.dateLabel !==
                        message.dateLabel) && (
                      <div className="mb-4 flex justify-center">
                        <span className="rounded-full bg-[#E9EDF5] px-4 py-1.5 text-sm font-semibold text-[#52617D] dark:bg-gray-700 dark:text-gray-200">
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
                        'max-w-[90%] rounded-2xl px-4 py-3',
                        'sm:max-w-[75%] sm:px-4.5 sm:py-3.5',
                        message.sender === 'me'
                          ? 'rounded-br-sm bg-[#29346F] text-white'
                          : 'rounded-bl-sm border border-[#E1E6F0] bg-white text-[#344054] dark:border-gray-700 dark:bg-[#1F2937] dark:text-gray-100',
                      )}
                    >
                      <p className="whitespace-pre-wrap break-words text-base sm:text-lg font-normal leading-relaxed">
                        {message.content}
                      </p>

                      <p
                        className={cn(
                          'mt-2 text-right text-xs sm:text-sm font-normal',
                          message.sender === 'me'
                            ? 'text-white/75'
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
                <p className="m-auto text-center text-sm sm:text-base font-normal text-[#64748B] dark:text-gray-400">
                  Aucun message dans cette conversation.
                </p>
              )}
            </div>

            {/* SENDER */}
            {senderOptions.length > 0 && (
              <div className="flex shrink-0 items-center gap-3 border-t border-[#E1E6F0] px-3 py-2.5 dark:border-gray-700 sm:px-4">
                <label
                  htmlFor="message-sender"
                  className="shrink-0 text-sm sm:text-base font-normal text-[#64748B] dark:text-gray-400"
                >
                  Écrire
                </label>

                <select
                  id="message-sender"
                  value={selectedSender}
                  onChange={(event) =>
                    setSelectedSender(event.target.value)
                  }
                  className={cn(
                    'h-11 sm:h-12 min-w-0 flex-1 rounded-lg',
                    'border border-[#C8CED9] bg-white px-3',
                    'text-sm sm:text-base font-normal text-[#344054]',
                    'outline-none focus:border-[#29346F]',
                    'dark:border-gray-700 dark:bg-[#1F2937] dark:text-white',
                  )}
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
              className="shrink-0 border-t border-[#E1E6F0] p-3 dark:border-gray-700 sm:p-3.5"
            >
              <div className="flex items-center gap-2.5">
                <textarea
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder={`Écrire à ${activeConversation.name}...`}
                  rows={1}
                  className={cn(
                    'min-h-[52px] min-w-0 flex-1 resize-y rounded-xl',
                    'border border-[#C8CED9] bg-white px-4 py-3',
                    'text-base sm:text-lg font-normal text-[#344054]',
                    'placeholder:text-base sm:placeholder:text-lg placeholder:font-normal placeholder:text-[#7B8494]',
                    'outline-none focus:border-[#29346F] focus:ring-2 focus:ring-[#29346F]/10',
                    'dark:border-gray-700 dark:bg-[#1F2937] dark:text-white',
                  )}
                />

                <AppButton
                  type="button"
                  variant="outline"
                  size="md"
                  icon={<LinkIcon size={20} strokeWidth={1.8} />}
                  onClick={() =>
                    onAttachLink?.(activeConversation.id)
                  }
                  className="size-11 shrink-0 !px-2"
                />

                <AppButton
                  type="submit"
                  size="md"
                  icon={<Send size={20} strokeWidth={1.8} />}
                  disabled={!draft.trim()}
                  className="size-11 shrink-0 !px-2"
                />
              </div>

              <p className="mt-3 px-1 text-xs sm:text-sm font-normal leading-relaxed text-[#64748B] dark:text-gray-400">
                Texte et liens seulement, pas de pièce jointe :
                partagez un lien vers vos documents. En cas de problème
                avec un membre, écrivez à l’équipe BCD.
              </p>
            </form>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center p-6 text-center text-base font-normal text-[#64748B] dark:text-gray-400">
            Sélectionnez une conversation pour afficher les messages.
          </div>
        )}
      </div>
    </section>
  );
}
