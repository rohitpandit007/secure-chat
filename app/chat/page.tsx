"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase/client";
import { ChatWindow } from "@/components/chat/chat-window";

interface Message {
  id: string;
  content: string;
  sender_id: string;
  sender_username?: string;
  created_at: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get current user
    const getCurrentUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setCurrentUserId(user?.id || null);
      setIsLoading(false);
    };

    getCurrentUser();

    // Subscribe to messages
    const channel = supabase
      .channel("messages")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "messages",
        },
        (payload) => {
          if (payload.eventType === "INSERT") {
            setMessages((prev) => [...prev, payload.new as Message]);
          } else if (payload.eventType === "UPDATE") {
            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === payload.new.id ? (payload.new as Message) : msg
              )
            );
          } else if (payload.eventType === "DELETE") {
            setMessages((prev) =>
              prev.filter((msg) => msg.id !== payload.old.id)
            );
          }
        }
      )
      .subscribe();

    // Load initial messages
    const loadMessages = async () => {
      const { data, error } = await supabase
        .from("messages")
        .select("*")
        .order("created_at", { ascending: true })
        .limit(50);

      if (error) {
        console.error("Error loading messages:", error);
      } else {
        setMessages(data || []);
      }
    };

    loadMessages();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleSendMessage = async (content: string) => {
    if (!currentUserId) {
      console.error("User not authenticated");
      return;
    }

    const { data, error } = await supabase
      .from("messages")
      .insert({
        content,
        sender_id: currentUserId,
      })
      .select()
      .single();

    if (error) {
      console.error("Error sending message:", error);
    }
    // Message will be added via real-time subscription
  };

  return (
    <div className="h-screen flex flex-col">
      <div className="border-b p-4 bg-background">
        <h1 className="text-2xl font-bold">Aegis Chat</h1>
        <p className="text-sm text-muted-foreground">
          Secure messaging platform
        </p>
      </div>
      <div className="flex-1 overflow-hidden">
        <ChatWindow
          messages={messages}
          currentUserId={currentUserId || undefined}
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}

