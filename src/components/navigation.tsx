"use client";

import Link from "next/link";
import { ThemeToggle } from "./ui/theme-toggle";
import { SignInButton } from "./auth/sign-in-button";
import { Github, Home, FileText, BookOpen, Settings } from "lucide-react";
import { useSession } from "next-auth/react";
import { isAdmin } from "@/server/auth";

export function Navigation() {
  const { data: session } = useSession();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-white/80 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-950/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link 
          href="/" 
          className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors"
        >
          Clay Gendron
        </Link>
        
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-4">
            <Link 
              href="/" 
              className="text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors flex items-center gap-1"
            >
              <Home className="h-4 w-4" />
              Home
            </Link>
            <Link 
              href="/resume" 
              className="text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors flex items-center gap-1"
            >
              <FileText className="h-4 w-4" />
              Resume
            </Link>
            <Link 
              href="/blog" 
              className="text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors flex items-center gap-1"
            >
              <BookOpen className="h-4 w-4" />
              Blog
            </Link>
{session && isAdmin(session) && (
              <Link 
                href="/blog/admin" 
                className="text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors flex items-center gap-1"
              >
                <Settings className="h-4 w-4" />
                Admin
              </Link>
            )}
            <a 
              href="https://github.com/ClayGendron" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors flex items-center gap-1"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
          
          <SignInButton />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}