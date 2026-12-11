'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { getToken } from '@/lib/auth';

function subscribeToStorage(onChange) {
  window.addEventListener('storage', onChange);
  return () => window.removeEventListener('storage', onChange);
}

export default function LandingNav() {
  const loggedIn = useSyncExternalStore(
    subscribeToStorage,
    () => Boolean(getToken()),
    () => false
  );

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-deep-teal/10 bg-base/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20 md:px-10">
        <Link
          href="/"
          className="text-xl font-black tracking-tighter text-deep-teal uppercase md:text-2xl"
        >
          Merit Gate.
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-bold tracking-widest text-text-body uppercase md:flex">
          <a href="#how" className="transition-colors hover:text-rose">
            How it works
          </a>
          <a href="#features" className="transition-colors hover:text-rose">
            Features
          </a>
        </nav>

        <div className="flex items-center gap-3 md:gap-5">
          {loggedIn ? (
            <Link
              href="/dashboard"
              className="flex items-center gap-2 rounded-full bg-deep-teal px-5 py-2.5 text-sm font-bold tracking-widest text-white uppercase transition-colors hover:bg-rose"
            >
              Dashboard <ChevronRight size={16} />
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-bold tracking-widest text-deep-teal uppercase transition-colors hover:text-rose"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-deep-teal px-5 py-2.5 text-sm font-bold tracking-widest text-white uppercase transition-colors hover:bg-rose"
              >
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
