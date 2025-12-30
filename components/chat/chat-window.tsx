"use client";

import { useEffect, useRef } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChatMessage } from "./chat-message";
import { ChatInput } from "./chat-input";

interface Message {
  id: string;
  content: string;
  sender_id: string;
  sender_username?: string;
  created_at: string;
}

interface ChatWindowProps {
  messages: Message[];
  currentUserId?: string;
  onSendMessage: (message: string) => void;
  isLoading?: boolean;
}

export function ChatWindow({
  messages,
  currentUserId,
  onSendMessage,
  isLoading,
}: ChatWindowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4" ref={scrollRef}>
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full min-h-[400px] text-muted-foreground">
              <p>No messages yet. Start the conversation!</p>
            </div>
          ) : (
            messages.map((message) => (
              <ChatMessage
                key={message.id}
                message={message}
                currentUserId={currentUserId}
              />
            ))
          )}
        </div>
      </ScrollArea>
      <ChatInput onSendMessage={onSendMessage} disabled={isLoading} />
    </div>
  );
}

