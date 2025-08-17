import { Suspense } from 'react';
import { AuthGuard } from '@/components/auth/AuthGuard';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { Logo } from '@/components/common/Logo';
import { ThemeToggle } from '@/components/common/ThemeToggle';

export default function RegisterPage() {
  return (
    <AuthGuard requireAuth={false}>
      <div className="min-h-screen bg-gradient-to-br from-light/20 via-white to-accent/10 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <header className="container mx-auto px-4 py-6 flex justify-between items-center">
          <Logo size="lg" />
          <ThemeToggle />
        </header>
        
        <div className="container mx-auto px-4 py-12 flex items-center justify-center">
          <Suspense fallback={<div>Loading...</div>}>
            <RegisterForm />
          </Suspense>
        </div>
      </div>
    </AuthGuard>
  );
}