"use client";

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import ChatInterface from '@/components/chat-interface';
import { type Department } from '@/lib/types';
import { Icons } from '@/components/icons';

const departments: Department[] = [
  { id: 'procurement', name: 'Procurement', icon: Icons.procurement },
  { id: 'hr', name: 'HR', icon: Icons.hr },
  { id: 'finance', name: 'Finance', icon: Icons.finance },
  { id: 'transport', name: 'Transport', icon: Icons.transport },
  { id: 'health', name: 'Health', icon: Icons.health },
  { id: 'education', name: 'Education', icon: Icons.education },
];

export default function Home() {
  const [department, setDepartment] = useState<Department['id']>(departments[0].id);

  return (
    <main>
      <AppLayout
        departments={departments}
        selectedDepartment={department}
        onSelectDepartment={setDepartment}
      >
        <ChatInterface department={department} />
      </AppLayout>
    </main>
  );
}
