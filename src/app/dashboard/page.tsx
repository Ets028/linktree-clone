"use client";

import { useState } from 'react';
import { AuthGuard } from '@/components/auth/AuthGuard';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { LinkCard } from '@/components/dashboard/LinkCard';
import { LinkModal } from '@/components/dashboard/LinkModal';
import { EmptyState } from '@/components/common/EmptyState';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useLinks } from '@/hooks/useLinks';
import { Link, LinkForm } from '@/types';

export default function DashboardPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLink, setEditingLink] = useState<Link | null>(null);
  
  const {
    links,
    isLoading,
    createLink,
    updateLink,
    deleteLink,
    isCreating,
    isUpdating,
    isDeleting,
  } = useLinks();

  const handleAddLink = () => {
    setEditingLink(null);
    setIsModalOpen(true);
  };

  const handleEditLink = (link: Link) => {
    setEditingLink(link);
    setIsModalOpen(true);
  };

  const handleSubmitLink = (data: LinkForm) => {
    if (editingLink) {
      updateLink({ linkId: editingLink.id, ...data });
    } else {
      createLink(data);
    }
    setIsModalOpen(false);
    setEditingLink(null);
  };

  const handleDeleteLink = (linkId: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus link ini?')) {
      deleteLink(linkId);
    }
  };

  if (isLoading) {
    return (
      <AuthGuard>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <LoadingSpinner size="lg" className="mx-auto justify-center items-center" />
            <p className="text-gray-600 dark:text-gray-400 mt-4">
              Memuat dashboard...
            </p>
          </div>
        </div>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <DashboardHeader onAddLink={handleAddLink} />
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Link
                </h3>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-100 mt-2">
                  {links.length}
                </p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Klik
                </h3>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-100 mt-2">
                  {links.reduce((total, link) => total + link.clicks, 0)}
                </p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Rata-rata Klik
                </h3>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-100 mt-2">
                  {links.length > 0 
                    ? Math.round(links.reduce((total, link) => total + link.clicks, 0) / links.length)
                    : 0
                  }
                </p>
              </div>
            </div>

            {/* Links Section */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  Link Anda
                </h2>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {links.length} link
                </span>
              </div>

              {links.length === 0 ? (
                <EmptyState onAddLink={handleAddLink} />
              ) : (
                <div className="grid gap-4">
                  {links.map((link) => (
                    <LinkCard
                      key={link.id}
                      link={link}
                      onEdit={handleEditLink}
                      onDelete={handleDeleteLink}
                      isDeleting={isDeleting}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>

        <LinkModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingLink(null);
          }}
          onSubmit={handleSubmitLink}
          editingLink={editingLink}
          isLoading={isCreating || isUpdating}
        />
      </div>
    </AuthGuard>
  );
}