"use client"

import * as React from "react"
import { Check, Languages } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type LanguageSelectorProps = {
  language: string;
  onLanguageChange: (language: 'en' | 'hi' | 'kn') => void;
};

export function LanguageSelector({ language, onLanguageChange }: LanguageSelectorProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Languages className="h-5 w-5" />
          <span className="sr-only">Select Language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => onLanguageChange('en')}>
          <Check className={cn("mr-2 h-4 w-4", language === 'en' ? "opacity-100" : "opacity-0")} />
          English
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onLanguageChange('hi')}>
          <Check className={cn("mr-2 h-4 w-4", language === 'hi' ? "opacity-100" : "opacity-0")} />
          हिन्दी
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onLanguageChange('kn')}>
          <Check className={cn("mr-2 h-4 w-4", language === 'kn' ? "opacity-100" : "opacity-0")} />
          ಕನ್ನಡ
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
