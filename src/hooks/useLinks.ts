import { linksApi } from "@/lib/api";
import { LinkForm } from "@/lib/validations";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useLinks = () => {
  const queryClient = useQueryClient();

  const { data: links = [], isLoading } = useQuery({
    queryKey: ['links'],
    queryFn: linksApi.getLinks,
  });

  const createLinkMutation = useMutation({
    mutationFn: ({ title, url }: LinkForm) => linksApi.createLink(title, url),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['links'] });
      toast.success('Link berhasil ditambahkan!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Gagal menambahkan link');
    },
  });

  const updateLinkMutation = useMutation({
    mutationFn: ({ linkId, title, url }: { linkId: string } & LinkForm) => 
      linksApi.updateLink(linkId, title, url),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['links'] });
      toast.success('Link berhasil diperbarui!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Gagal memperbarui link');
    },
  });

  const deleteLinkMutation = useMutation({
    mutationFn: linksApi.deleteLink,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['links'] });
      toast.success('Link berhasil dihapus!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Gagal menghapus link');
    },
  });

  return {
    links,
    isLoading,
    createLink: createLinkMutation.mutate,
    updateLink: updateLinkMutation.mutate,
    deleteLink: deleteLinkMutation.mutate,
    isCreating: createLinkMutation.isPending,
    isUpdating: updateLinkMutation.isPending,
    isDeleting: deleteLinkMutation.isPending,
  };
};