"use client";

import { ExternalLink, Share2, Heart } from "lucide-react";
import { PublicProfile as PublicProfileType } from "@/types";
import { generateGradient } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { Logo } from "@/components/common/Logo";
import { PublicLinkCard } from "./PublicLinkCard";

interface PublicProfileProps {
  profile: PublicProfileType;
}

export const PublicProfile = ({ profile }: PublicProfileProps) => {
  const gradientClass = generateGradient(profile.username);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profile.username} - LinkTree`,
          text: `Lihat semua link dari ${profile.username}`,
          url: window.location.href,
        });
      } catch (error) {
        // Fallback to clipboard
        navigator.clipboard.writeText(window.location.href);
      }
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-light/20 via-white to-accent/10 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-200 dark:bg-gray-900/80 dark:border-gray-800">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Logo size="md" />
          <div className="flex items-center gap-2">
            <Button
              onClick={handleShare}
              variant="ghost"
              size="icon"
              className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
            >
              <Share2 className="w-4 h-4" />
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          {/* Profile Header */}
          <div className="text-center mb-8">
            <div className={`w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r ${gradientClass} flex items-center justify-center shadow-lg`}>
              <span className="text-2xl font-bold text-white">
                {profile.username.charAt(0).toUpperCase()}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              @{profile.username}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Semua link dalam satu tempat ✨
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            {profile.links.map((link) => (
              <PublicLinkCard key={link.id} link={link} />
            ))}
          </div>

          {/* Footer */}
          <div className="text-center mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-1">
              Dibuat oleh <Heart className="w-4 h-4 text-red-500" fill="currentColor" /> 
              eldevs
            </p>
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="mt-2 text-primary hover:text-secondary"
            >
              <a href="/auth/register">
                Buat halaman Anda sendiri
              </a>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};