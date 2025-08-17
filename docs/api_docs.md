# 📌 Dokumentasi API Linktree Clone

Dokumentasi ini menjelaskan semua endpoint yang tersedia di backend **Linktree Clone**.  

**URL Dasar:**  
```
http://localhost:3000
```

---

## 🔐 Authentication
Endpoint untuk registrasi dan login pengguna.

### 1. Registrasi Pengguna Baru
**Endpoint:**  
```
POST /api/auth/register
```

**Deskripsi:** Membuat akun pengguna baru.  

**Request Body:** `application/json`  
```json
{
  "username": "johndoe",
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Success Response (201 Created):**
```json
{
  "id": "clx...",
  "username": "johndoe",
  "email": "john.doe@example.com",
  "createdAt": "2023-10-27T10:00:00.000Z",
  "updatedAt": "2023-10-27T10:00:00.000Z"
}
```

**Error Responses:**
- `400 Bad Request`: Jika username, email, atau password tidak diisi.  
- `409 Conflict`: Jika username atau email sudah terdaftar.  

---

### 2. Login Pengguna
**Endpoint:**  
```
POST /api/auth/login
```

**Deskripsi:** Mengautentikasi pengguna dan mengembalikan token JWT.  

**Request Body:** `application/json`  
```json
{
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Success Response (200 OK):**
```json
{
  "message": "Login berhasil",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "clx...",
    "username": "johndoe",
    "email": "john.doe@example.com"
  }
}
```

**Error Responses:**
- `400 Bad Request`: Jika email atau password tidak diisi.  
- `401 Unauthorized`: Jika password salah.  
- `404 Not Found`: Jika pengguna dengan email tersebut tidak ditemukan.  

---

## 🔗 Links (Protected)
Endpoint untuk mengelola link. **Memerlukan JWT Authentication.**

**Header Wajib:**  
```
Authorization: Bearer <JWT_TOKEN>
```

### 1. Membuat Link Baru
**Endpoint:**  
```
POST /api/links
```

**Deskripsi:** Menambahkan link baru untuk pengguna yang sedang login.  

**Request Body:** `application/json`  
```json
{
  "title": "My Portfolio",
  "url": "https://johndoe.com"
}
```

**Success Response (201 Created):**
```json
{
  "id": "clx...",
  "title": "My Portfolio",
  "url": "https://johndoe.com",
  "clicks": 0,
  "ownerId": "clx...",
  "createdAt": "2023-10-27T11:00:00.000Z",
  "updatedAt": "2023-10-27T11:00:00.000Z"
}
```

---

### 2. Mendapatkan Semua Link Pengguna
**Endpoint:**  
```
GET /api/links
```

**Deskripsi:** Mengambil semua link milik pengguna yang sedang login.  

**Success Response (200 OK):**
```json
[
  {
    "id": "clx...",
    "title": "My Portfolio",
    "url": "https://johndoe.com",
    "clicks": 0,
    "ownerId": "clx...",
    "createdAt": "2023-10-27T11:00:00.000Z",
    "updatedAt": "2023-10-27T11:00:00.000Z"
  }
]
```

---

### 3. Memperbarui Link
**Endpoint:**  
```
PATCH /api/links/{linkId}
```

**Deskripsi:** Mengubah title atau url dari link tertentu.  

**Request Body:** `application/json`  
```json
{
  "title": "My Updated Portfolio",
  "url": "https://new-johndoe.com"
}
```

**Success Response (200 OK):**  
Mengembalikan objek link yang sudah diperbarui.  

**Error Responses:**
- `403 Forbidden`: Jika pengguna bukan pemilik link.  
- `404 Not Found`: Jika link dengan linkId tersebut tidak ditemukan.  

---

### 4. Menghapus Link
**Endpoint:**  
```
DELETE /api/links/{linkId}
```

**Deskripsi:** Menghapus link tertentu.  

**Success Response (200 OK):**  
```
Link deleted successfully
```

**Error Responses:**
- `403 Forbidden`: Jika pengguna bukan pemilik link.  
- `404 Not Found`: Jika link dengan linkId tersebut tidak ditemukan.  

---

## 🌍 Public
Endpoint publik yang tidak memerlukan autentikasi.

### 1. Mendapatkan Profil Publik Pengguna
**Endpoint:**  
```
GET /api/public/{username}
```

**Deskripsi:** Mengambil data profil dan daftar link pengguna berdasarkan username.  

**Success Response (200 OK):**
```json
{
  "id": "clx...",
  "username": "johndoe",
  "links": [
    {
      "id": "clx...",
      "title": "My Portfolio",
      "url": "https://johndoe.com"
    },
    {
      "id": "cly...",
      "title": "My GitHub",
      "url": "https://github.com/johndoe"
    }
  ]
}
```

**Error Responses:**
- `404 Not Found`: Jika pengguna dengan username tersebut tidak ditemukan.  
