"use client";

import React, { useRef, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Icons } from "@/components/icons";
import type { ChatMessage as ChatMessageType, Department } from "@/lib/types";
import { askAI, transcribeAudio } from "@/app/actions";
import { ChatMessage } from "./chat-message";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { LanguageSelector } from "./language-selector";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"


const translations = {
  en: {
    initialMessage: "Hello! I'm GovAssist AI. How can I help you today? Please select a department and ask a question.",
    thinking: "GovAssist AI is thinking...",
    placeholder: "Ask about policies, procedures, or FAQs...",
    recording: "Recording... Click mic to stop"
  },
  hi: {
    initialMessage: "नमस्ते! मैं GovAssist AI हूँ। मैं आज आपकी मदद कैसे कर सकता हूँ? कृपया एक विभाग चुनें और एक प्रश्न पूछें।",
    thinking: "GovAssist AI सोच रहा है...",
    placeholder: "नीतियों, प्रक्रियाओं, या FAQs के बारे में पूछें...",
    recording: "रिकॉर्डिंग हो रही है... रोकने के लिए माइक पर क्लिक करें"
  },
  kn: {
    initialMessage: "ನಮಸ್ಕಾರ! ನಾನು GovAssist AI. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ? ದಯವಿಟ್ಟು ಒಂದು ಇಲಾಖೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಿ.",
    thinking: "GovAssist AI ಯೋಚಿಸುತ್ತಿದೆ...",
    placeholder: "ನೀತಿಗಳು, ಕಾರ್ಯವಿಧಾನಗಳು, ಅಥವಾ FAQs ಬಗ್ಗೆ ಕೇಳಿ...",
    recording: "ರೆಕಾರ್ಡಿಂಗ್ ಆಗುತ್ತಿದೆ... ನಿಲ್ಲಿಸಲು ಮೈಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ"
  }
};

type ChatInterfaceProps = {
  department: Department['id'];
};

export default function ChatInterface({ department }: ChatInterfaceProps) {
  const { toast } = useToast();
  const [language, setLanguage] = useState<'en' | 'hi' | 'kn'>('en');

  const initialMessage: ChatMessageType = {
    id: 'initial-0',
    role: 'assistant',
    content: translations[language].initialMessage,
  };

  const [messages, setMessages] = useState<ChatMessageType[]>([initialMessage]);
  const [input, setInput] = useState("");
  const [isPending, startTransition] = useTransition();
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };
  
  React.useEffect(() => {
    setMessages([{
      id: 'initial-0',
      role: 'assistant',
      content: translations[language].initialMessage
    }]);
  }, [language]);


  const handleSendQuery = (query: string) => {
    const userMessage: ChatMessageType = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query,
    };

    const thinkingMessage: ChatMessageType = {
      id: `system-${Date.now()}`,
      role: 'system',
      content: translations[language].thinking,
    };
    
    setMessages(prev => [...prev, userMessage, thinkingMessage]);

    startTransition(async () => {
      const result = await askAI({ query: userMessage.content, department, language });

      if (result.error) {
        toast({
          variant: "destructive",
          title: "An Error Occurred",
          description: result.error,
        });
        setMessages(prev => prev.slice(0, -1)); // Remove thinking message
        return;
      }

      if (result.data) {
        const aiMessage: ChatMessageType = {
          id: `asst-${Date.now()}`,
          role: 'assistant',
          content: result.data.answer,
          fallbackSuggestion: result.data.confidence < 0.7 ? result.data.fallbackSuggestion : undefined,
        };
        setMessages(prev => [...prev.slice(0, -1), aiMessage]);
      }
    });
  }

  const handleSubmit = (e?: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault();
    if (!input.trim() || isPending) return;
    handleSendQuery(input.trim());
    setInput("");
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const base64Audio = reader.result as string;
          startTransition(async () => {
            const result = await transcribeAudio({ audioDataUri: base64Audio });
            if(result.data?.text) {
              handleSendQuery(result.data.text);
            } else if (result.error) {
              toast({
                variant: 'destructive',
                title: 'Transcription Failed',
                description: result.error,
              });
            }
          });
        };
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      toast({
        variant: 'destructive',
        title: 'Microphone access denied',
        description: 'Please allow microphone access in your browser settings to use voice input.',
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleMicClick = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };
  
  React.useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  return (
    <div className="flex h-[calc(100vh-theme(spacing.16))] md:h-screen flex-col">
      <div className="flex items-center justify-end px-4 py-2 border-b">
        <Select value={language} onValueChange={(value) => setLanguage(value as 'en' | 'hi' | 'kn')}>
          <SelectTrigger className="w-[120px]">
            <SelectValue placeholder="Language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="hi">हिन्दी</SelectItem>
            <SelectItem value="kn">ಕನ್ನಡ</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <ScrollArea className="flex-1" ref={scrollAreaRef}>
        <div className="container mx-auto max-w-3xl px-4 py-8 space-y-6">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
        </div>
      </ScrollArea>

      <div className="border-t bg-background">
        <div className="container mx-auto max-w-3xl p-4">
          <form ref={formRef} onSubmit={handleSubmit} className="relative">
            <Textarea
              value={input}
              onChange={handleInputChange}
              placeholder={isRecording ? translations[language].recording : translations[language].placeholder}
              className="resize-none pr-20 min-h-[52px]"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  if (formRef.current) {
                    formRef.current.requestSubmit();
                  }
                }
              }}
              rows={1}
              disabled={isPending || isRecording}
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
              <Button
                type="button"
                size="icon"
                variant="ghost"
                onClick={handleMicClick}
                disabled={isPending}
              >
                <Icons.mic className={cn("text-muted-foreground", isRecording && "text-destructive animate-pulse")} />
                <span className="sr-only">{isRecording ? "Stop recording" : "Start recording"}</span>
              </Button>
              <Button
                type="submit"
                size="icon"
                disabled={isPending || !input.trim()}
              >
                <Icons.send />
                <span className="sr-only">Send message</span>
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
