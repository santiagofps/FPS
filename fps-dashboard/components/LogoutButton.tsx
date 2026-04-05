'use client';

import { useRouter } from 'next/navigation';

export function LogoutButton() {
  const router = useRouter();
  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }
  return (
    <button
      onClick={logout}
      className="text-xs text-white/70 hover:text-white underline"
    >
      Sign out
    </button>
  );
}
