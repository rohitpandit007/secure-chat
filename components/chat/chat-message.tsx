import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format } from "date-fns";

interface ChatMessageProps {
  message: {
    id: string;
    content: string;
    sender_id: string;
    sender_username?: string;
    created_at: string;
  };
  currentUserId?: string;
}

export function ChatMessage({ message, currentUserId }: ChatMessageProps) {
  const isOwnMessage = message.sender_id === currentUserId;
  const initials = message.sender_username
    ? message.sender_username
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  return (
    <div
      className={`flex gap-3 ${
        isOwnMessage ? "flex-row-reverse" : "flex-row"
      }`}
    >
      <Avatar className="h-8 w-8">
        <AvatarImage src="" alt={message.sender_username || "User"} />
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <div
        className={`flex flex-col gap-1 ${
          isOwnMessage ? "items-end" : "items-start"
        }`}
      >
        <div
          className={`rounded-lg px-4 py-2 max-w-[80%] ${
            isOwnMessage
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground"
          }`}
        >
          <p className="text-sm">{message.content}</p>
        </div>
        <span className="text-xs text-muted-foreground">
          {format(new Date(message.created_at), "HH:mm")}
        </span>
      </div>
    </div>
  );
}

