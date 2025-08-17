import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose'; // Library modern untuk verifikasi JWT

// Fungsi untuk mendapatkan kunci rahasia dalam format yang benar
const getSecretKey = () => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error('JWT_SECRET environment variable is not set');
    }
    return new TextEncoder().encode(secret);
};

export async function middleware(request: NextRequest) {
    console.log("🛡️ Middleware triggered:", request.nextUrl.pathname);
    // 1. Dapatkan token dari header Authorization
    const authHeader = request.headers.get('Authorization');
    const token = authHeader?.split(' ')[1]; // Format: "Bearer TOKEN"

    // 2. Jika tidak ada token, kembalikan error Unauthorized
    if (!token) {
        return new NextResponse(
            JSON.stringify({ success: false, message: 'Authentication token required' }),
            { status: 401, headers: { 'Content-Type': 'application/json' } }
        );
    }

    try {
        // 3. Verifikasi token menggunakan 'jose'
        const { payload } = await jwtVerify(token, getSecretKey());

        // 4. Jika verifikasi berhasil, tambahkan userId ke header permintaan
        // agar bisa diakses oleh API route handler
        const requestHeaders = new Headers(request.headers);
        requestHeaders.set('X-User-Id', payload.userId as string);

        // 5. Lanjutkan ke API route yang dituju dengan header yang sudah dimodifikasi
        return NextResponse.next({
            request: {
                headers: requestHeaders,
            },
        });

    } catch (err) {
        // 6. Jika token tidak valid (kadaluwarsa, salah, dll.)
        console.error('JWT Verification Error:', err);
        return new NextResponse(
            JSON.stringify({ success: false, message: 'Invalid or expired token' }),
            { status: 401, headers: { 'Content-Type': 'application/json' } }
        );
    }
}

// Konfigurasi path mana saja yang akan dijalankan oleh middleware ini
export const config = {
    matcher: '/api/links/:path*',
     // Melindungi semua rute di bawah /api/links
};