"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, Link as LinkIcon, Type } from "lucide-react";
import { LinkForm, linkSchema } from "@/lib/validations";
import { Link } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

interface LinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: LinkForm) => void;
  editingLink?: Link | null;
  isLoading?: boolean;
}

export const LinkModal = ({ 
  isOpen, 
  onClose, 
  onSubmit, 
  editingLink, 
  isLoading 
}: LinkModalProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<LinkForm>({
    resolver: zodResolver(linkSchema),
  });

  useEffect(() => {
    if (editingLink) {
      setValue("title", editingLink.title);
      setValue("url", editingLink.url);
    } else {
      reset();
    }
  }, [editingLink, setValue, reset]);

  const handleFormSubmit = (data: LinkForm) => {
    onSubmit(data);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-xl font-semibold">
            {editingLink ? "Edit Link" : "Tambah Link Baru"}
          </CardTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
            <div className="space-y-2">
              <div className="relative">
                <Type className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  {...register("title")}
                  placeholder="Judul link (contoh: Portfolio Saya)"
                  className="pl-10"
                  disabled={isLoading}
                />
              </div>
              {errors.title && (
                <p className="text-sm text-red-500">{errors.title.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <div className="relative">
                <LinkIcon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  {...register("url")}
                  placeholder="https://example.com"
                  className="pl-10"
                  disabled={isLoading}
                />
              </div>
              {errors.url && (
                <p className="text-sm text-red-500">{errors.url.message}</p>
              )}
            </div>

            <div className="flex gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1"
                disabled={isLoading}
              >
                Batal
              </Button>
              <Button
                type="submit"
                variant="gradient"
                className="flex-1"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <LoadingSpinner size="sm" className="mr-2" />
                    {editingLink ? "Menyimpan..." : "Menambah..."}
                  </>
                ) : (
                  editingLink ? "Simpan" : "Tambah"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};