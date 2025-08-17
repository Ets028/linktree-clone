import { Plus, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface EmptyStateProps {
  onAddLink: () => void;
}

export const EmptyState = ({ onAddLink }: EmptyStateProps) => {
  return (
    <Card className="border-dashed border-2 border-gray-300 dark:border-gray-700">
      <CardContent className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-6">
          <Link2 className="w-8 h-8 text-accent" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
          Belum Ada Link
        </h3>
        <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-sm">
          Mulai dengan menambahkan link pertama Anda. Bagikan semua platform media sosial dan situs web Anda dalam satu tempat.
        </p>
        <Button onClick={onAddLink} variant="gradient" size="lg">
          <Plus className="w-4 h-4 mr-2" />
          Tambah Link Pertama
        </Button>
      </CardContent>
    </Card>
  );
};