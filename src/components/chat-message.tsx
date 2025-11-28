import { cn } from "@/lib/utils";
import type { ChatMessage as ChatMessageType } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Icons, Logo } from "@/components/icons";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

type ChatMessageProps = {
  message: ChatMessageType;
};

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";
  const isSystem = message.role === "system";

  if (isSystem) {
    return (
      <div className="flex items-center justify-center py-2 text-sm text-muted-foreground">
        <p>{message.content}</p>
      </div>
    );
  }

  return (
    <div
      className={cn("flex items-start gap-4", isUser && "justify-end")}
    >
      {!isUser && (
        <Avatar className="h-9 w-9 border">
          <AvatarFallback>
            <Logo className="h-5 w-5 text-primary" />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          "max-w-md rounded-lg px-4 py-3 text-sm shadow-sm",
          isUser
            ? "rounded-br-none bg-primary text-primary-foreground"
            : "rounded-bl-none bg-card"
        )}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>

        {message.fallbackSuggestion && (
          <Alert className="mt-4 border-accent/50 bg-accent/20 text-accent-foreground">
            <Icons.help className="h-4 w-4 stroke-accent-foreground" />
            <AlertTitle className="font-semibold text-accent-foreground">Need more help?</AlertTitle>
            <AlertDescription className="text-accent-foreground/90">
              {message.fallbackSuggestion}
              <Button variant="outline" size="sm" className="mt-3 bg-transparent border-accent/50 hover:bg-accent/30">
                Contact Helpdesk
              </Button>
            </AlertDescription>
          </Alert>
        )}
      </div>
      {isUser && (
        <Avatar className="h-9 w-9 border">
          <AvatarFallback>You</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
