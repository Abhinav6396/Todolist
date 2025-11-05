// src/app/experiences/[...slug]/page.tsx
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';

// Dynamically import the TodoApp component to avoid SSR issues
const TodoApp = dynamic(() => import('@/app/page'), { ssr: false });

export default function WhopExperiencePage() {
  const router = useRouter();

  // You can add any Whop-specific logic here
  useEffect(() => {
    // Example: Verify Whop authentication if needed
    // const verifyWhopAuth = async () => {
    //   // Your Whop auth verification logic
    // };
    // verifyWhopAuth();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <TodoApp />
    </div>
  );
}