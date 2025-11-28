"use client";

import React from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
  SidebarGroup,
  SidebarGroupLabel
} from '@/components/ui/sidebar';
import { Icons, Logo } from '@/components/icons';
import { UserNav } from './user-nav';
import type { Department } from '@/lib/types';

type AppLayoutProps = {
  children: React.ReactNode;
  departments: Department[];
  selectedDepartment: Department['id'];
  onSelectDepartment: (id: Department['id']) => void;
};

export function AppLayout({
  children,
  departments,
  selectedDepartment,
  onSelectDepartment,
}: AppLayoutProps) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-2.5">
            <Logo className="size-8 text-primary" />
            <h2 className="text-xl font-semibold tracking-tight font-headline">
              GovAssist AI
            </h2>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Departments</SidebarGroupLabel>
            <SidebarMenu>
              {departments.map((dept) => (
                <SidebarMenuItem key={dept.id}>
                  <SidebarMenuButton
                    onClick={() => onSelectDepartment(dept.id)}
                    isActive={selectedDepartment === dept.id}
                    className="justify-start"
                    tooltip={dept.name}
                  >
                    <dept.icon />
                    <span>{dept.name}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <UserNav />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:hidden">
          <div className="flex items-center gap-2.5">
            <Logo className="size-7 text-primary" />
            <h2 className="text-lg font-semibold tracking-tight font-headline">
              GovAssist AI
            </h2>
          </div>
          <SidebarTrigger>
            <Icons.menu />
          </SidebarTrigger>
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
