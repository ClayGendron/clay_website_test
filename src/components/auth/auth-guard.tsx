"use client";

import { useSession } from "next-auth/react";
import { type ReactNode } from "react";
import { SignInButton } from "./sign-in-button";
import { isAdmin } from "@/server/auth";

interface AuthGuardProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export function AuthGuard({ children, fallback }: AuthGuardProps) {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-white dark:bg-neutral-950 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-neutral-600 dark:text-neutral-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      fallback || (
        <div className="min-h-screen bg-white dark:bg-neutral-950 flex items-center justify-center">
          <div className="text-center space-y-6 max-w-md">
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                Authentication Required
              </h1>
              <p className="text-neutral-600 dark:text-neutral-400">
                You need to sign in to access the admin features.
              </p>
            </div>
            <div className="flex justify-center">
              <SignInButton />
            </div>
          </div>
        </div>
      )
    );
  }

  // Check if user is admin
  if (!isAdmin(session)) {
    return (
      <div className="min-h-screen bg-white dark:bg-neutral-950 flex items-center justify-center">
        <div className="text-center space-y-6 max-w-md">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
              Access Denied
            </h1>
            <p className="text-neutral-600 dark:text-neutral-400">
              You don't have permission to access the admin features.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}