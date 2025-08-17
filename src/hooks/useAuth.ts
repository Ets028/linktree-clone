import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/store/authStore';
import { authApi } from '@/lib/api';
import { LoginForm, RegisterForm} from '@/lib/validations';
import { toast } from 'sonner';

export const useAuth = () => {
  const { login, logout, user, isAuthenticated } = useAuthStore();
  const queryClient = useQueryClient();

  const loginMutation = useMutation({
    mutationFn: ({ email, password }: LoginForm) => authApi.login(email, password),
    onSuccess: (data) => {
      login(data.token, data.user);
      toast.success('Login berhasil!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Login gagal');
    },
  });

  const registerMutation = useMutation({
    mutationFn: ({ username, email, password }: RegisterForm) => 
      authApi.register(username, email, password),
    onSuccess: () => {
      toast.success('Registrasi berhasil! Silakan login.');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Registrasi gagal');
    },
  });

  const logoutHandler = () => {
    logout();
    queryClient.clear();
    toast.success('Logout berhasil!');
  };

  return {
    user,
    isAuthenticated,
    login: loginMutation.mutate,
    register: registerMutation.mutate,
    logout: logoutHandler,
    isLoginLoading: loginMutation.isPending,
    isRegisterLoading: registerMutation.isPending,
  };
};