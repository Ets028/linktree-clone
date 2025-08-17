import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

/**
 * @swagger
 * /api/auth/login:
 * post:
 * summary: Login pengguna
 * description: Mengautentikasi pengguna dengan email dan password, dan mengembalikan JWT.
 * tags: [Auth]
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * required:
 * - email
 * - password
 * properties:
 * email:
 * type: string
 * format: email
 * example: "john.doe@example.com"
 * password:
 * type: string
 * format: password
 * example: "password123"
 * responses:
 * '200':
 * description: Login berhasil, token JWT dikembalikan.
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * token:
 * type: string
 * user:
 * type: object
 * properties:
 * id:
 * type: string
 * username:
 * type: string
 * email:
 * type: string
 * '400':
 * description: Input tidak lengkap (email atau password kosong).
 * '401':
 * description: Unauthorized, password salah.
 * '404':
 * description: Not Found, pengguna dengan email tersebut tidak ditemukan.
 * '500':
 * description: Terjadi kesalahan pada server.
 */
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, password } = body;

        // 1. Validasi input
        if (!email || !password) {
            return new NextResponse('Mohon isi email dan password', { status: 400 });
        }

        // 2. Cari pengguna berdasarkan email
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            return new NextResponse('Pengguna tidak ditemukan', { status: 404 });
        }

        // 3. Bandingkan password yang diberikan dengan hash di database
        const isPasswordCorrect = await bcrypt.compare(password, user.password);

        if (!isPasswordCorrect) {
            return new NextResponse('Password salah', { status: 401 }); // 401 Unauthorized
        }

        // 4. Buat token JWT jika password benar
        const token = jwt.sign(
            { userId: user.id, email: user.email },
            process.env.JWT_SECRET!,
            { expiresIn: '24h' } // Token berlaku selama 24 jam
        );
        
        // 5. Kembalikan token dan data pengguna (tanpa password)
        const { password: _, ...userWithoutPassword } = user;

        return NextResponse.json({
            message: "Login berhasil",
            token,
            user: userWithoutPassword
        });

    } catch (error) {
        console.error('[LOGIN_ERROR]', error);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}