import { notFound } from 'next/navigation';
import prisma from '@/lib/prisma';
import { PublicProfile } from '@/components/public/PublicProfile'; // <-- GANTI DENGAN PATH YANG BENAR

// Definisikan tipe data yang cocok dengan prop komponen Anda
// Pastikan tipe ini sama dengan yang Anda definisikan di @/types
interface PublicProfileType {
    id: string;
    username: string;
    links: {
        id: string;
        title: string;
        url: string;
    }[];
}

// Fungsi ini mengambil data langsung dari database
async function getUserProfile(username: string): Promise<PublicProfileType | null> {
    try {
        const userWithLinks = await prisma.user.findUnique({
            where: {
                username: username,
            },
            select: {
                id: true,
                username: true,
                links: {
                    orderBy: {
                        createdAt: 'asc',
                    },
                    select: {
                        id: true,
                        title: true,
                        url: true,
                    },
                },
            },
        });
        return userWithLinks;
    } catch (error) {
        console.error("Failed to fetch user profile from DB:", error);
        return null;
    }
}

// Props untuk halaman kita
interface ProfilePageProps {
    params: {
        username: string;
    };
}

// React Server Component yang menjadi 'pembungkus'
export default async function ProfilePage({ params: { username } }: ProfilePageProps) {
    // 1. Ambil data di server
    const userProfile = await getUserProfile(username);

    // 2. Jika data tidak ditemukan, tampilkan halaman 404
    if (!userProfile) {
        notFound();
    }

    // 3. Render Client Component Anda dan berikan data sebagai prop
    return <PublicProfile profile={userProfile} />;
}