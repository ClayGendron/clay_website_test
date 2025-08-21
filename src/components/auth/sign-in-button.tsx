"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import Image from "next/image";
import { LogIn, LogOut, User } from "lucide-react";

export function SignInButton() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="h-9 w-9 rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950 animate-pulse">
        <div className="h-full w-full" />
      </div>
    );
  }

  if (session) {
    return (
      <div className="flex items-center gap-2">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg">
          {session.user?.image ? (
            <Image 
              src={session.user.image} 
              alt="Profile" 
              width={24}
              height={24}
              className="w-6 h-6 rounded-full"
            />
          ) : (
            <User className="h-4 w-4 text-neutral-600 dark:text-neutral-400" />
          )}
          <span className="text-sm text-neutral-700 dark:text-neutral-300">
            {session.user?.name}
          </span>
        </div>
        <button
          onClick={() => signOut()}
          className="h-9 w-9 rounded-lg border border-neutral-200 bg-white p-2 hover:bg-neutral-50 transition-colors dark:border-neutral-800 dark:bg-neutral-950 dark:hover:bg-neutral-900"
          aria-label="Sign out"
        >
          <LogOut className="h-4 w-4 text-neutral-800 dark:text-neutral-200" />
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => signIn("github")}
      className="h-9 w-9 rounded-lg border border-neutral-200 bg-white p-2 hover:bg-neutral-50 transition-colors dark:border-neutral-800 dark:bg-neutral-950 dark:hover:bg-neutral-900"
      aria-label="Sign in"
    >
      <LogIn className="h-4 w-4 text-neutral-800 dark:text-neutral-200" />
    </button>
  );
}