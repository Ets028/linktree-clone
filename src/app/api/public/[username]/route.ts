import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

interface IParams {
    username?: string;
}

/**
 * @swagger
 * /api/public/{username}:
 * get:
 * summary: Mendapatkan profil publik dan link pengguna
 * description: Mengambil data profil publik dan daftar link seorang pengguna berdasarkan username-nya. Tidak memerlukan autentikasi.
 * tags: [Public]
 * parameters:
 * - in: path
 * name: username
 * required: true
 * schema:
 * type: string
 * description: Username dari pengguna yang halamannya ingin ditampilkan.
 * responses:
 * '200':
 * description: Data profil dan link berhasil diambil.
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * username:
 * type: string
 * links:
 * type: array
 * items:
 * type: object
 * properties:
 * id:
 * type: string
 * title:
 * type: string
 * url:
 * type: string
 * '404':
 * description: Pengguna dengan username tersebut tidak ditemukan.
 * '500':
 * description: Terjadi kesalahan pada server.
 */
export async function GET(request: Request, { params }: { params: IParams }) {
    console.log("📥 Route /api/public hit with:", params.username);
    try {
      console.log("Attempting database query...");
        const { username } = params;

        if (!username) {
            return new NextResponse('Username is required', { status: 400 });
        }

        // 1. Cari pengguna berdasarkan username
        // Kita juga akan langsung mengambil (include) semua link yang terhubung
        const userWithLinks = await prisma.user.findUnique({
            where: {
                username: username,
            },
            select: {
                id: true,
                username: true,
                links: { // Ambil semua link yang dimiliki pengguna ini
                    orderBy: {
                        createdAt: 'asc', // Urutkan dari yang paling lama dibuat
                    },
                    select: { // Hanya pilih data link yang relevan untuk publik
                        id: true,
                        title: true,
                        url: true,
                    },
                },
            },
        });
        console.log("Database query successful.");
        // 2. Jika pengguna tidak ditemukan, kembalikan 404
        if (!userWithLinks) {
            return new NextResponse('User not found', { status: 404 });
        }

        // 3. Kembalikan data yang sudah diformat
        return NextResponse.json(userWithLinks);
        
    } catch (error) {
        console.error("ERROR IN API ROUTE:", error);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}