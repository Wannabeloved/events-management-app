import React from 'react';
import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';
import { Button } from '@/shared/ui/button';

export const Header = () => {
  const { data: session, status } = useSession();

  return (
    <header className="flex items-center justify-between py-5 border-b mb-8">
      <Link href="/" className="flex items-center gap-2 group">
        <div className="w-8 h-8 bg-black text-white flex items-center justify-center rounded font-bold text-lg group-hover:bg-gray-800 transition-colors">
          R
        </div>
        <span className="font-semibold text-xl">Result School</span>
      </Link>

      <div className="flex items-center gap-4">
        {status === 'loading' ? (
          <div className="h-10 w-24 bg-gray-100 animate-pulse rounded"></div>
        ) : session ? (
          <>
            <span className="text-gray-600">
              {session.user?.name || session.user?.email} &larr;
            </span>
            <Link href="/events/create">
              <Button variant="primary">Создать событие</Button>
            </Link>
            <button
              onClick={() => signOut()}
              className="text-sm text-gray-500 hover:text-black transition-colors"
            >
              Выйти
            </button>
          </>
        ) : (
          <button
            onClick={() => signIn()}
            className="flex items-center gap-1 text-gray-600 hover:text-black transition-colors"
          >
            Войти &rarr;
          </button>
        )}
      </div>
    </header>
  );
};
