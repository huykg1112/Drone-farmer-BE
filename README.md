<h1 align="center">🚁 Drone Farmer – Backend API</h1>

<p align="center">
  Nền tảng kết nối nông dân và chủ máy bay phun thuốc drone theo mô hình Uber/Grab
</p>

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-v11-E0234E?logo=nestjs&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-v5.7-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white" />
  <img src="https://img.shields.io/badge/Redis-7-DC382D?logo=redis&logoColor=white" />
  <img src="https://img.shields.io/badge/Socket.IO-v4-010101?logo=socketdotio&logoColor=white" />
  <img src="https://img.shields.io/badge/Swagger-OpenAPI_3-85EA2D?logo=swagger&logoColor=black" />
</p>

---

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Kiến trúc](#kiến-trúc)
- [Tech Stack](#tech-stack)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [Yêu cầu môi trường](#yêu-cầu-môi-trường)
- [Cài đặt & Chạy](#cài-đặt--chạy)
- [Biến môi trường](#biến-môi-trường)
- [Database & Migrations](#database--migrations)
- [API Documentation](#api-documentation)
- [WebSocket Events](#websocket-events)
- [Modules](#modules)
- [Scripts](#scripts)
- [Bảo mật](#bảo-mật)

---

## Giới thiệu

**Drone Farmer** là nền tảng kết nối nông dân cần phun thuốc với các chủ đội drone nông nghiệp. Hệ thống hoạt động theo mô hình tương tự Uber/Grab với các tính năng:

- 📍 Đặt lịch phun thuốc và matching tự động với đội drone gần nhất
- 🗺️ Tối ưu tuyến đường bay theo thuật toán VRP (Vehicle Routing Problem)
- 📡 Theo dõi vị trí đội bay realtime qua WebSocket
- 💬 Chat & gọi điện real-time giữa nông dân và chủ drone
- 🔔 Push notification qua Firebase Cloud Messaging
- 💳 Quản lý gói dịch vụ và thanh toán cho chủ drone

---

## Kiến trúc

Dự án áp dụng **Domain-Driven Design (DDD)** với 10 Bounded Contexts:

```
┌─────────────────────────────────────────────────────┐
│                    API Gateway                       │
│              (NestJS – Port 3000)                    │
├──────────┬──────────┬──────────┬────────────────────┤
│   Auth   │   Farm   │ Booking  │   DroneTeam        │
├──────────┼──────────┼──────────┼────────────────────┤
│ Schedule │ Tracking │   Chat   │   Notification     │
├──────────┴──────────┴──────────┴────────────────────┤
│                 Payment  │  User/Profile             │
├─────────────────────────────────────────────────────┤
│         PostgreSQL        │         Redis            │
│     (TypeORM + Migrations)│   (Cache + BullMQ)       │
└─────────────────────────────────────────────────────┘
```

**Patterns áp dụng:**
- **DDD** – Domain Events, Aggregates, Repositories, Value Objects
- **CQRS** – Command/Query Separation (`@nestjs/cqrs`)
- **Event-Driven** – Internal events qua `EventEmitter2`
- **Queue-based** – BullMQ cho schedule optimization (VRP)

---

## Tech Stack

| Thành phần | Công nghệ | Version |
|-----------|-----------|---------|
| Framework | NestJS | 11.x |
| Language | TypeScript | 5.7.x |
| Database | PostgreSQL | 16.x |
| ORM | TypeORM | 0.3.x |
| Cache / Queue Broker | Redis | 7.x |
| Queue | BullMQ (`@nestjs/bull`) | 11.x |
| Auth | JWT + Passport | - |
| WebSocket | Socket.IO | 4.x |
| Push Notification | Firebase Admin SDK | 13.x |
| API Docs | Swagger / OpenAPI 3 | 11.x |
| Validation | class-validator + class-transformer | - |
| Rate Limiting | `@nestjs/throttler` | 6.x |
| Security | Helmet + CORS + RBAC | - |

---

## Cấu trúc dự án

```
backend/
├── src/
│   ├── main.ts                        # Bootstrap + Swagger + Security
│   ├── app.module.ts                  # Root module
│   │
│   ├── database/
│   │   ├── data-source.ts             # TypeORM DataSource (CLI migrations)
│   │   └── migrations/                # Migration files
│   │
│   ├── shared/
│   │   ├── config/                    # app.config, database.config, jwt.config
│   │   ├── decorators/                # @CurrentUser, @Public, @Roles
│   │   ├── domain/                    # Base classes: AggregateRoot, ValueObject, DomainEvent
│   │   ├── filters/                   # HttpExceptionFilter (global)
│   │   ├── guards/                    # JwtAuthGuard, RolesGuard
│   │   ├── interceptors/              # LoggingInterceptor, TransformInterceptor
│   │   └── value-objects/             # Money (VND), Coordinates (Haversine)
│   │
│   └── modules/
│       ├── auth/                      # Đăng ký, đăng nhập, JWT, RBAC
│       ├── user/                      # Profile, device token
│       ├── farm/                      # Quản lý đất nông nghiệp
│       ├── booking/                   # Đặt lịch, state machine
│       ├── drone-team/                # Drone owner, đội bay, thành viên
│       ├── schedule/                  # Lịch bay, VRP optimization (BullMQ)
│       ├── tracking/                  # Vị trí realtime (WebSocket)
│       ├── chat/                      # Chat realtime (WebSocket)
│       ├── notification/              # Push notification (Firebase)
│       └── payment/                   # Gói dịch vụ, subscription
│
├── .env                               # Biến môi trường (không commit)
├── .env.example                       # Mẫu biến môi trường
├── package.json
├── tsconfig.json
└── nest-cli.json
```

---

## Yêu cầu môi trường

| Công cụ | Phiên bản tối thiểu |
|---------|---------------------|
| Node.js | >= 20.x |
| npm | >= 10.x |
| PostgreSQL | >= 14.x |
| Redis | >= 6.x |

---

## Cài đặt & Chạy

### 1. Clone & cài dependencies

```bash
git clone <repo-url>
cd drone-farmer/backend
npm install
```

### 2. Cấu hình môi trường

```bash
cp .env.example .env
# Chỉnh sửa .env với thông tin local của bạn
```

### 3. Tạo database

```bash
# PostgreSQL
psql -U postgres -c "CREATE DATABASE drone_farmer;"
```

### 4. Chạy migrations

```bash
npm run migration:run
```

### 5. Khởi chạy

```bash
# Development (watch mode)
npm run start:dev

# Production
npm run build
npm run start:prod
```

Server khởi động tại: **http://localhost:3000**

Swagger UI tại: **http://localhost:3000/api/docs**

---

## Biến môi trường

Tạo file `.env` từ `.env.example`:

```dotenv
# Application
NODE_ENV=development
PORT=3000

# Database (PostgreSQL)
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=drone_farmer
DB_SYNCHRONIZE=false          # Luôn false – dùng migrations
DB_LOGGING=true

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# JWT
JWT_SECRET=<random-32-char-secret>
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=<random-32-char-secret>
JWT_REFRESH_EXPIRES_IN=7d

# Firebase (Push Notification)
FIREBASE_PROJECT_ID=
FIREBASE_PRIVATE_KEY=
FIREBASE_CLIENT_EMAIL=

# AWS S3 (File Storage)
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_REGION=ap-southeast-1
AWS_S3_BUCKET=drone-farmer-assets

# Rate Limiting
THROTTLE_TTL=60
THROTTLE_LIMIT=100
```

> ⚠️ **Không bao giờ commit file `.env` vào Git.**

---

## Database & Migrations

Dự án dùng **TypeORM Migrations** – không dùng `synchronize: true` trong production.

### Các lệnh migration

```bash
# Chạy tất cả migration pending
npm run migration:run

# Tạo migration mới từ thay đổi entity
npm run migration:generate -- src/database/migrations/TenMigration

# Revert migration gần nhất
npm run migration:revert
```

### Danh sách tables (~20 tables hiện tại)

| Domain | Tables |
|--------|--------|
| Auth | `users`, `roles`, `user_roles`, `sessions` |
| User | `user_profiles`, `user_devices` |
| Farm | `farms` |
| Booking | `bookings`, `booking_status_logs` |
| DroneTeam | `drone_owners`, `drone_teams`, `drone_team_members` |
| Schedule | `flight_schedules`, `flight_schedule_items` |
| Tracking | `team_locations` |
| Chat | `chat_rooms`, `messages` |
| Notification | `notifications` |
| Payment | `plans`, `subscriptions` |

---

## API Documentation

Swagger UI có sẵn khi chạy môi trường `development` hoặc `staging`:

```
GET http://localhost:3000/api/docs
```

### Base URL

```
http://localhost:3000/api/v1
```

### Authentication

Tất cả API (trừ `/auth/*`) yêu cầu JWT Bearer token:

```http
Authorization: Bearer <access_token>
```

### Response Format

**Thành công:**
```json
{
  "success": true,
  "data": { ... },
  "timestamp": "2026-03-07T10:00:00.000Z"
}
```

**Lỗi:**
```json
{
  "success": false,
  "error": {
    "statusCode": 400,
    "message": "Validation failed",
    "errors": ["field is required"]
  },
  "timestamp": "2026-03-07T10:00:00.000Z"
}
```

### Endpoints tóm tắt

| Module | Prefix | Endpoints |
|--------|--------|-----------|
| Auth | `/api/v1/auth` | register, login, refresh, logout |
| Users | `/api/v1/users` | profile, devices |
| Farms | `/api/v1/farms` | CRUD mảnh đất |
| Bookings | `/api/v1/bookings` | Đặt lịch, cập nhật trạng thái |
| Drone Teams | `/api/v1/drone-teams` | Owner, teams, members |
| Schedules | `/api/v1/schedules` | Lịch bay, tối ưu VRP |
| Tracking | `/api/v1/tracking` | Vị trí hiện tại |
| Notifications | `/api/v1/notifications` | Danh sách, đánh dấu đọc |
| Payments | `/api/v1/payments` | Plans, subscription |

> 👉 Xem đầy đủ tại [docs/API Checklist.md](../docs/API%20Checklist.md)

---

## WebSocket Events

### Namespace `/tracking`

| Event | Chiều | Mô tả |
|-------|-------|--------|
| `update_location` | Client → Server | Team member cập nhật GPS |
| `watch_team` | Client → Server | Subscribe theo dõi đội |
| `team_location` | Server → Client | Broadcast vị trí mới |

**Ví dụ kết nối:**
```javascript
const socket = io('http://localhost:3000/tracking', {
  auth: { token: 'Bearer <access_token>' }
});

socket.emit('watch_team', { teamId: 'uuid' });
socket.on('team_location', (data) => console.log(data));
```

### Namespace `/chat`

| Event | Chiều | Mô tả |
|-------|-------|--------|
| `join_room` | Client → Server | Vào phòng chat |
| `send_message` | Client → Server | Gửi tin nhắn |
| `new_message` | Server → Client | Nhận tin nhắn mới |

**Ví dụ:**
```javascript
const chat = io('http://localhost:3000/chat');

chat.emit('join_room', { roomId: 'uuid' });
chat.emit('send_message', { roomId: 'uuid', senderId: 'uuid', content: 'Xin chào!' });
chat.on('new_message', (msg) => console.log(msg));
```

---

## Modules

### Auth Module
- Đăng ký / Đăng nhập bằng phone hoặc email
- JWT Access Token (15 phút) + Refresh Token (7 ngày)
- Session-based refresh token lưu DB
- RBAC với Guards: `JwtAuthGuard`, `RolesGuard`
- Decorator: `@Public()`, `@Roles()`, `@CurrentUser()`

### Booking Module
- State machine với 6 trạng thái: `pending → confirmed → on_the_way → spraying → completed / cancelled`
- Ghi log mỗi lần đổi trạng thái
- Transaction-safe với TypeORM `DataSource.transaction()`
- Phát Domain Events sau mỗi thay đổi trạng thái

### Schedule Module
- Tối ưu tuyến đường bay theo **VRP algorithm**
- Xử lý bất đồng bộ qua **BullMQ queue** (`schedule-optimization`)
- Retry 3 lần, exponential backoff

### Tracking Module
- Cập nhật vị trí realtime qua WebSocket (`/tracking`)
- Upsert vị trí hiện tại vào `team_locations`
- Clients subscribe theo `teamId` room

---

## Scripts

```bash
# Development
npm run start:dev          # Start với watch mode
npm run start:debug        # Start với debugger

# Production
npm run build              # Compile TypeScript
npm run start:prod         # Chạy từ dist/

# Code quality
npm run lint               # ESLint + auto-fix
npm run format             # Prettier

# Testing
npm run test               # Unit tests
npm run test:watch         # Watch mode
npm run test:cov           # Coverage report
npm run test:e2e           # E2E tests

# Database
npm run migration:run      # Chạy tất cả migrations
npm run migration:generate -- src/database/migrations/<Name>   # Tạo migration
npm run migration:revert   # Revert migration gần nhất
```

---

## Bảo mật

| Tính năng | Cách triển khai |
|-----------|----------------|
| Authentication | JWT (RS256 / HS256) + Refresh Token rotation |
| Authorization | RBAC với `@Roles()` decorator |
| Password | bcrypt (salt rounds: 12) |
| HTTP Headers | Helmet.js |
| Rate Limiting | ThrottlerGuard (100 req / 60s) |
| Input Validation | class-validator + `whitelist: true` |
| CORS | Cấu hình origin whitelist |
| SQL Injection | TypeORM parameterized queries |
| Sensitive Data | `@Exclude()` trên các field nhạy cảm |

---

## Đóng góp

1. Tạo branch: `git checkout -b feature/ten-tinh-nang`
2. Commit theo convention: `feat: mô tả` / `fix: mô tả` / `chore: mô tả`
3. Mở Pull Request vào `develop`

---

<p align="center">Made with ❤️ for Vietnamese agriculture</p>
