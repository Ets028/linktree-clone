"use client";

import { LogOut, Plus, User, ExternalLink } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/common/Logo";
import { ThemeToggle } from "@/components/common/ThemeToggle";

interface DashboardHeaderProps {
  onAddLink: () => void;
}

export const DashboardHeader = ({ onAddLink }: DashboardHeaderProps) => {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:border-gray-800 dark:bg-gray-900/95 dark:supports-[backdrop-filter]:bg-gray-900/60">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Logo size="lg" />
        
        <div className="flex items-center gap-4">
          <Button
            onClick={onAddLink}
            variant="solid"
            size="sm"
            className="hidden sm:flex"
          >
            <Plus className="w-4 h-4 mr-2" />
            Tambah Link
          </Button>
          
          <Button
            onClick={onAddLink}
            variant="solid"
            size="icon"
            className="sm:hidden"
          >
            <Plus className="w-4 h-4" />
          </Button>

          <Button
            asChild
            variant="outline"
            size="sm"
          >
            <a
              href={`/${user?.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Lihat Halaman
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="icon"
            className="sm:hidden"
          >
            <a
              href={`/${user?.username}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </Button>

          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800">
            <User className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {user?.username}
            </span>
          </div>

          <ThemeToggle />

          <Button
            onClick={logout}
            variant="ghost"
            size="icon"
            className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
};