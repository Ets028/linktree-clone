import { AlertTriangle, Home, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Logo } from "@/components/common/Logo";

interface NotFoundProps {
  username: string;
}

export const NotFound = ({ username }: NotFoundProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-light/20 via-white to-accent/10 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-md mx-auto text-center">
        <div className="mb-8">
          <Logo size="lg" />
        </div>
        
        <Card className="backdrop-blur-sm bg-white/95 dark:bg-gray-900/95 border-0 shadow-2xl">
          <CardHeader className="text-center">
            <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Pengguna Tidak Ditemukan
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-600 dark:text-gray-400">
              Pengguna dengan username <span className="font-semibold text-primary">@{username}</span> tidak ditemukan.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Pastikan username yang Anda masukkan sudah benar, atau mungkin pengguna tersebut belum membuat akun.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 pt-4">
              <Button
                asChild
                variant="outline"
                className="flex-1"
              >
                <Link href="/">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Kembali
                </Link>
              </Button>
              <Button
                asChild
                variant="gradient"
                className="flex-1"
              >
                <Link href="/auth/register">
                  <Home className="w-4 h-4 mr-2" />
                  Buat Akun
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};