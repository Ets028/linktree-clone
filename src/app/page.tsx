import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowRight, Star, Users, Zap, Shield, Heart, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/common/Logo';
import { ThemeToggle } from '@/components/common/ThemeToggle';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-light/20 via-white to-accent/10 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="container mx-auto px-4 py-6 flex justify-between items-center">
        <Logo size="lg" />
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Button asChild variant="ghost">
            <Link href="/auth/login">Masuk</Link>
          </Button>
          <Button asChild variant="gradient" >
            <Link href="/auth/register">Daftar Gratis</Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Satu Link
            </span>
            <br />
            <span className="text-gray-900 dark:text-gray-100">
              Semua Platform Anda
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Buat halaman link yang menarik dan profesional. Bagikan semua platform media sosial, 
            portfolio, dan situs web Anda dalam satu tempat yang mudah diakses.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button asChild size="lg" variant="gradient" className="text-lg px-8 py-3">
              <Link href="/auth/register">
                Mulai Gratis
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8 py-3">
              <Link href="#features">
                Pelajari Lebih Lanjut
              </Link>
            </Button>
          </div>

          {/* Demo Preview */}
          <div className="relative max-w-sm mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 blur-3xl"></div>
            <Card className="relative backdrop-blur-sm bg-white/95 dark:bg-gray-900/95 border-0 shadow-2xl">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">JD</span>
                </div>
                <h3 className="font-bold text-lg mb-4">@johndoe</h3>
                <div className="space-y-3">
                  {['Portfolio Saya', 'Instagram', 'LinkedIn', 'GitHub'].map((title, index) => (
                    <div
                      key={title}
                      className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg text-left"
                    >
                      {title}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100">
            Mengapa Memilih LinkTree Clone?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Platform yang mudah digunakan dengan fitur-fitur canggih untuk mengelola semua link Anda
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: <Zap className="w-8 h-8" />,
              title: "Cepat & Mudah",
              description: "Setup dalam hitungan menit. Interface yang intuitif dan user-friendly."
            },
            {
              icon: <Users className="w-8 h-8" />,
              title: "Analitik Link",
              description: "Lacak jumlah klik pada setiap link untuk memahami performa konten Anda."
            },
            {
              icon: <Shield className="w-8 h-8" />,
              title: "Aman & Terpercaya",
              description: "Data Anda aman dengan enkripsi tingkat enterprise dan backup otomatis."
            },
            {
              icon: <Star className="w-8 h-8" />,
              title: "Desain Menarik",
              description: "Template yang modern dan responsive, cocok untuk semua perangkat."
            },
            {
              icon: <Heart className="w-8 h-8" />,
              title: "100% Gratis",
              description: "Tidak ada biaya tersembunyi. Semua fitur tersedia gratis selamanya."
            },
            {
              icon: <Github className="w-8 h-8" />,
              title: "Open Source",
              description: "Kode sumber terbuka, dapat dikustomisasi sesuai kebutuhan Anda."
            }
          ].map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-full mx-auto mb-4 flex items-center justify-center text-primary">
                  {feature.icon}
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="bg-gradient-to-r from-primary to-secondary text-white border-0">
          <CardContent className="text-center p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Siap Memulai Perjalanan Digital Anda?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Bergabunglah dengan ribuan pengguna yang telah mempercayakan LinkTree Clone 
              untuk mengelola kehadiran online mereka.
            </p>
            <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-3">
              <Link href="/auth/register">
                Buat Akun Sekarang
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <Logo size="md" />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                © 2024 LinkTree Clone. Dibuat dengan ❤️ di Indonesia.
              </p>
            </div>
            <div className="flex gap-6 text-sm text-gray-600 dark:text-gray-400">
              <Link href="/privacy" className="hover:text-primary transition-colors">
                Kebijakan Privasi
              </Link>
              <Link href="/terms" className="hover:text-primary transition-colors">
                Syarat & Ketentuan
              </Link>
              <Link href="/contact" className="hover:text-primary transition-colors">
                Kontak
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}