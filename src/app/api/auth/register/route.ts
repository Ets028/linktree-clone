import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma'; // Mengimpor instance Prisma Client kita
import bcrypt from 'bcryptjs';   // Mengimpor bcrypt untuk hashing password

/**
 * @swagger
 * /api/auth/register:
 * post:
 * summary: Registrasi pengguna baru
 * description: Membuat akun pengguna baru dengan username, email, dan password.
 * tags: [Auth]
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * required:
 * - username
 * - email
 * - password
 * properties:
 * username:
 * type: string
 * example: "johndoe"
 * email:
 * type: string
 * format: email
 * example: "john.doe@example.com"
 * password:
 * type: string
 * format: password
 * example: "password123"
 * responses:
 * '201':
 * description: Pengguna berhasil dibuat.
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * id:
 * type: string
 * username:
 * type: string
 * email:
 * type: string
 * '400':
 * description: Input tidak lengkap (username, email, atau password kosong).
 * '409':
 * description: Konflik, email atau username sudah digunakan.
 * '500':
 * description: Terjadi kesalahan pada server.
 */
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { username, email, password } = body;

        // 1. Validasi input dasar
        if (!username || !email || !password) {
            return new NextResponse('Mohon isi semua field: username, email, dan password', { status: 400 });
        }

        // 2. Cek apakah email atau username sudah ada
        const existingUserByEmail = await prisma.user.findUnique({
            where: { email: email }
        });

        if (existingUserByEmail) {
            return new NextResponse('Email sudah digunakan', { status: 409 }); // 409 Conflict
        }

        const existingUserByUsername = await prisma.user.findUnique({
            where: { username: username }
        });

        if (existingUserByUsername) {
            return new NextResponse('Username sudah digunakan', { status: 409 });
        }

        // 3. Hash password sebelum disimpan
        const hashedPassword = await bcrypt.hash(password, 12);

        // 4. Buat pengguna baru di database
        const newUser = await prisma.user.create({
            data: {
                username,
                email,
                password: hashedPassword,
            },
        });

        // 5. Kembalikan respons sukses tanpa menyertakan password
        const { password: _, ...userWithoutPassword } = newUser;
        return NextResponse.json(userWithoutPassword, { status: 201 }); // 201 Created

    } catch (error) {
        console.error('[REGISTRATION_ERROR]', error);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}