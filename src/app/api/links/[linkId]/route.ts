import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { headers } from 'next/headers';

interface IParams {
    linkId?: string;
}

/**
 * @swagger
 * /api/links/{linkId}:
 * patch:
 * summary: Memperbarui link tertentu
 * description: Mengubah title atau url dari sebuah link berdasarkan ID-nya. Pengguna harus menjadi pemilik link tersebut.
 * tags: [Links]
 * security:
 * - bearerAuth: []
 * parameters:
 * - in: path
 * name: linkId
 * required: true
 * schema:
 * type: string
 * description: ID unik dari link yang akan diperbarui.
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * title:
 * type: string
 * example: "My Updated Portfolio"
 * url:
 * type: string
 * format: uri
 * example: "https://new-johndoe.com"
 * responses:
 * '200':
 * description: Link berhasil diperbarui.
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/Link'
 * '400':
 * description: Input tidak valid atau tidak ada data untuk diperbarui.
 * '401':
 * description: Unauthorized, token tidak valid.
 * '403':
 * description: Forbidden, pengguna bukan pemilik link.
 * '404':
 * description: Link tidak ditemukan.
 * '500':
 * description: Terjadi kesalahan pada server.
 */
export async function PATCH(request: Request, { params }: { params: IParams }) {
    try {
        const headersList = await headers();
        const userId = headersList.get('X-User-Id');
        const { linkId } = params;
        const body = await request.json();
        const { title, url } = body;

        if (!userId) {
            return new NextResponse('Unauthorized', { status: 401 });
        }

        if (!linkId) {
            return new NextResponse('Link ID is required', { status: 400 });
        }
        
        if (!title && !url) {
            return new NextResponse('Title or URL is required for update', { status: 400 });
        }

        // Verifikasi bahwa link ini milik pengguna yang sedang login
        const linkToUpdate = await prisma.link.findUnique({
            where: { id: linkId },
        });

        if (!linkToUpdate) {
            return new NextResponse('Link not found', { status: 404 });
        }

        if (linkToUpdate.ownerId !== userId) {
            return new NextResponse('Forbidden: You do not own this link', { status: 403 });
        }

        // Lakukan pembaruan
        const updatedLink = await prisma.link.update({
            where: {
                id: linkId,
            },
            data: {
                title,
                url,
            },
        });

        return NextResponse.json(updatedLink);

    } catch (error) {
        console.error('[LINK_PATCH_ERROR]', error);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}


/**
 * @swagger
 * /api/links/{linkId}:
 * delete:
 * summary: Menghapus link tertentu
 * description: Menghapus sebuah link berdasarkan ID-nya. Pengguna harus menjadi pemilik link tersebut.
 * tags: [Links]
 * security:
 * - bearerAuth: []
 * parameters:
 * - in: path
 * name: linkId
 * required: true
 * schema:
 * type: string
 * description: ID unik dari link yang akan dihapus.
 * responses:
 * '200':
 * description: Link berhasil dihapus.
 * '401':
 * description: Unauthorized, token tidak valid.
 * '403':
 * description: Forbidden, pengguna bukan pemilik link.
 * '404':
 * description: Link tidak ditemukan.
 * '500':
 * description: Terjadi kesalahan pada server.
 */
export async function DELETE(request: Request, { params }: { params: IParams }) {
    try {
        const headersList = await headers();
        const userId = headersList.get('X-User-Id');
        const { linkId } = params;

        if (!userId) {
            return new NextResponse('Unauthorized', { status: 401 });
        }

        if (!linkId) {
            return new NextResponse('Link ID is required', { status: 400 });
        }

        // Verifikasi bahwa link ini milik pengguna yang sedang login
        const linkToDelete = await prisma.link.findUnique({
            where: { id: linkId },
        });

        if (!linkToDelete) {
            return new NextResponse('Link not found', { status: 404 });
        }

        if (linkToDelete.ownerId !== userId) {
            return new NextResponse('Forbidden: You do not own this link', { status: 403 });
        }

        // Lakukan penghapusan
        await prisma.link.delete({
            where: {
                id: linkId,
            },
        });

        return new NextResponse('Link deleted successfully', { status: 200 });

    } catch (error) {
        console.error('[LINK_DELETE_ERROR]', error);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}