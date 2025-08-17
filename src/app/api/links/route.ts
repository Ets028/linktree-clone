import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { headers } from 'next/headers';

/**
 * @swagger
 * /api/links:
 * get:
 * summary: Mendapatkan semua link pengguna
 * description: Mengambil daftar semua link milik pengguna yang sedang login. Membutuhkan token autentikasi.
 * tags: [Links]
 * security:
 * - bearerAuth: []
 * responses:
 * '200':
 * description: Daftar link berhasil diambil.
 * content:
 * application/json:
 * schema:
 * type: array
 * items:
 * $ref: '#/components/schemas/Link'
 * '401':
 * description: Unauthorized, token tidak valid atau tidak ada.
 * '500':
 * description: Terjadi kesalahan pada server.
 */
export async function GET(request: Request) {
    try {
        const headersList = await headers();
        const userId = headersList.get('X-User-Id');

        if (!userId) {
            return new NextResponse('Unauthorized', { status: 401 });
        }

        // Cari semua link yang ownerId-nya cocok dengan userId pengguna yang login
        const userLinks = await prisma.link.findMany({
            where: {
                ownerId: userId,
            },
            orderBy: {
                createdAt: 'desc', // Tampilkan link terbaru di paling atas
            },
        });

        return NextResponse.json(userLinks);

    } catch (error) {
        console.error('[LINKS_GET_ERROR]', error);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}

/**
 * @swagger
 * /api/links:
 * post:
 * summary: Membuat link baru
 * description: Menambahkan link baru untuk pengguna yang sedang login. Membutuhkan token autentikasi.
 * tags: [Links]
 * security:
 * - bearerAuth: []
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * required:
 * - title
 * - url
 * properties:
 * title:
 * type: string
 * example: "My Portfolio"
 * url:
 * type: string
 * format: uri
 * example: "https://johndoe.com"
 * responses:
 * '201':
 * description: Link berhasil dibuat.
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/Link'
 * '400':
 * description: Input tidak valid atau tidak lengkap.
 * '401':
 * description: Unauthorized, token tidak valid atau tidak ada.
 * '500':
 * description: Terjadi kesalahan pada server.
 */
export async function POST(request: Request) {
    try {
        // Mengambil userId dari header yang ditambahkan oleh middleware
        const headersList = await headers();
        const userId = headersList.get('X-User-Id');

        // Jika karena suatu alasan userId tidak ada, kembalikan error
        // (Meskipun middleware seharusnya sudah menangani ini)
        if (!userId) {
            return new NextResponse('Unauthorized', { status: 401 });
        }

        const body = await request.json();
        const { title, url } = body;

        // Validasi input
        if (!title || !url) {
            return new NextResponse('Title and URL are required', { status: 400 });
        }

        // Buat link baru di database dan hubungkan dengan pengguna (ownerId)
        const newLink = await prisma.link.create({
            data: {
                title,
                url,
                ownerId: userId,
            },
        });

        return NextResponse.json(newLink, { status: 201 });

    } catch (error) {
        console.error('[LINKS_POST_ERROR]', error);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}