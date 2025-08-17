import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { Logo } from "@/components/common/Logo";

export const PublicLoading = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-light/20 via-white to-accent/10 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
      <div className="text-center">
        <div className="mb-8">
          <Logo size="lg" />
        </div>
        <LoadingSpinner size="lg" className="mx-auto justify-center items-centerS" />
        <p className="text-gray-600 dark:text-gray-400 mt-4">
          Memuat profil...
        </p>
      </div>
    </div>
  );
};