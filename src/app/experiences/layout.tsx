'use client';

import { useEffect, useState } from 'react';

export default function WhopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null; // or a loading spinner
  }

  return (
    <>
      <title>Whop Todo App</title>
      <meta name="description" content="A todo app for Whop" />
      <main className="min-h-screen bg-white">
        {children}
      </main>
    </>
  );
}
