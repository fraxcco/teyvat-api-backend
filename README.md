<div align="center">

# Teyvat API

[![Node.js](https://img.shields.io/badge/Node.js-20.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/) [![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/) [![Express](https://img.shields.io/badge/Express-5.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/) [![MongoDB](https://img.shields.io/badge/MongoDB-7.x-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/) [![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

An open-source REST API providing comprehensive structured data on Genshin Impact characters and artifact sets. Built with TypeScript and Express for developers who want to integrate Teyvat's world into their applications.

[Getting Started](#getting-started) • [API Reference](#api-endpoints) • [Examples](#usage-examples) • [Contributing](CONTRIBUTING.md)

</div>

---

> **Disclaimer**  
> "Genshin Impact", "Teyvat", and all related names, logos, and assets are trademarks or registered trademarks of **HoYoverse / Cognosphere**.  
> This project is a community-made tool and has **no official affiliation** with HoYoverse. All data is fan-curated and open-source.

---

## Why Teyvat API?

Build your Genshin Impact apps faster with our battle-tested API:

| Feature                    | Description                                                     |
| -------------------------- | --------------------------------------------------------------- |
| **RESTful Design**         | Standard HTTP methods with consistent JSON responses            |
| **Pagination & Filtering** | Handle large datasets with `?page=1&limit=10&rarity=5`          |
| **Big Data Support**       | Efficient handling of large datasets                            |
| **Dual Authentication**    | Token-based authentication for users, API keys for applications |
| **High Performance**       | Caching, compression, optimized queries                         |
| **High Security**          | Rate limiting, input validation, Helmet.js, CORS                |
| **Observability**          | Structured logging and health checks                            |

---

## Getting Started

### Prerequisites

| Requirement | Version | Notes                                           |
| ----------- | ------- | ----------------------------------------------- |
| **Node.js** | 20.x+   | [Download](https://nodejs.org/)                 |
| **MongoDB** | 7.x+    | Local or [Atlas](https://www.mongodb.com/atlas) |
| **Redis**   | 7.x+    | Optional, for caching                           |
| **Git**     | Latest  | For cloning                                     |

### Quick Installation

```bash
# 1. Clone the repository
git clone https://github.com/fraxcco/teyvat-api-backend.git
cd teyvat-api-backend

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env

# 4. Start development server
npm run dev
```

The API will be running at `http://localhost:3000` 🎉

### Environment Configuration

Create a `.env` file with the following variables:

```env
# Server
PORT=
NODE_ENV=

# Database
MONGO_URL=
REDIS_URL=

# MongoDB Settings
MONGO_POOL_MIN=
MONGO_POOL_MAX=
MONGO_TIMEOUT_SOCKET=
MONGO_TIMEOUT_SERVER_SELECTION=

## JWT Authentication
JWT_SECRET=
REFRESH_TOKEN_SECRET=

## JWT Tokens Expiry
ACCESS_TOKEN_EXPIRY=
REFRESH_TOKEN_EXPIRY=

## Bcrypt Rounds
BCRYPT_ROUNDS=

# Pagination
DEFAULT_PAGE=
DEFAULT_LIMIT=

# Cache TTL
CACHE_TTL_ASSET=
CACHE_TTL_CHARACTER=
CACHE_TTL_ARTIFACT=

# Rate Limiting
RATE_LIMIT_GENERAL_WINDOW_MS=
RATE_LIMIT_GENERAL_MAX_REQUESTS=
RATE_LIMIT_AUTH_WINDOW_MS=
RATE_LIMIT_AUTH_MAX_REQUESTS=

# HTTP Settings
HTTP_BODY_SIZE_LIMIT=
HTTP_COMPRESSION_LEVEL=
HTTP_COMPRESSION_THRESHOLD=

# CORS
CORS_ORIGIN=
CORS_METHODS=
CORS_EXPOSED_HEADERS=
CORS_ALLOWED_HEADERS=
CORS_CREDENTIALS=
CORS_MAX_AGE=

# API KEY
API_KEY=
```

### Verify Installation

```bash
curl http://localhost:3000/health
```

Expected response:

```json
{
    "status": "healthy",
    "timestamp": "2025-01-01T00:00:00.000Z",
    "services": {
        "database": "connected",
        "cache": "connected"
    }
}
```

---

## Usage Examples

### Quick Start with cURL

```bash
# Register a new account
curl -X POST http://localhost:3000/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "traveler",
    "email": "traveler@teyvat.com",
    "password": "SecurePassword123"
  }'

# Login and get tokens
curl -X POST http://localhost:3000/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "traveler@teyvat.com",
    "password": "SecurePassword123"
  }'

# Fetch all characters (with API key)
curl "http://localhost:3000/v1/characters" \
  -H "x-api-key: YOUR_API_KEY"

# Fetch a specific character
curl "http://localhost:3000/v1/characters/diluc" \
  -H "x-api-key: YOUR_API_KEY"

# Filter characters by element and rarity
curl "http://localhost:3000/v1/characters?element=Pyro&rarity=5&limit=10" \
  -H "x-api-key: YOUR_API_KEY"
```

### JavaScript / TypeScript

```javascript
// Using fetch API
const API_KEY = "your-api-key";
const BASE_URL = "http://localhost:3000/v1";

// Get all 5-star Pyro characters
const response = await fetch(`${BASE_URL}/characters?element=Pyro&rarity=5`, { headers: { "x-api-key": API_KEY } });

const { success, data, meta } = await response.json();

console.log(`Found ${meta.total} characters`);
data.forEach((char) => console.log(char.name));
```

### Response Format

All responses follow a consistent structure:

```json
{
    "success": true,
    "status": 200,
    "data": {
        /* payload */
    },
    "meta": {
        "total": 100,
        "page": 1,
        "limit": 20,
        "totalPages": 5
    }
}
```

Error responses:

```json
{
    "success": false,
    "status": 400,
    "message": "Validation error: Invalid element"
}
```

---

## API Endpoints

### Health & Monitoring

| Method | Endpoint   | Description          | Auth |
| ------ | ---------- | -------------------- | ---- |
| `GET`  | `/health`  | Service health check | ❌   |

### Authentication

| Method | Endpoint            | Description           | Auth |
| ------ | ------------------- | --------------------- | ---- |
| `POST` | `/v1/auth/register` | Register new user     | ❌   |
| `POST` | `/v1/auth/login`    | Login, returns tokens | ❌   |
| `POST` | `/v1/auth/refresh`  | Refresh access token  | ❌   |
| `POST` | `/v1/auth/logout`   | Revoke refresh token  | ❌   |

### Characters

| Method | Endpoint             | Description         | Auth |
| ------ | -------------------- | ------------------- | ---- |
| `GET`  | `/v1/characters`     | List all characters | 🔑   |
| `GET`  | `/v1/characters/:id` | Get character by ID | 🔑   |

**Query Parameters:**

| Parameter   | Type    | Description            | Example             |
| ----------- | ------- | ---------------------- | ------------------- |
| `page`      | number  | Page number (1-1000)   | `?page=2`           |
| `limit`     | number  | Items per page (1-100) | `?limit=10`         |
| `element`   | string  | Filter by element      | `?element=Pyro`     |
| `weapon`    | string  | Filter by weapon type  | `?weapon=Sword`     |
| `region`    | string  | Filter by region       | `?region=Mondstadt` |
| `rarity`    | number  | Filter by rarity (4-5) | `?rarity=5`         |
| `sortBy`    | string  | Sort field             | `?sortBy=name`      |
| `sortOrder` | string  | Sort order (asc/desc)  | `?sortOrder=desc`   |
| `details`   | boolean | Include full details   | `?details=true`     |

### Artifacts

| Method | Endpoint            | Description            | Auth |
| ------ | ------------------- | ---------------------- | ---- |
| `GET`  | `/v1/artifacts`     | List all artifact sets | 🔑   |
| `GET`  | `/v1/artifacts/:id` | Get artifact set by ID | 🔑   |

**Query Parameters:**

| Parameter   | Type    | Description            | Example             |
| ----------- | ------- | ---------------------- | ------------------- |
| `page`      | number  | Page number (1-1000)   | `?page=2`           |
| `limit`     | number  | Items per page (1-100) | `?limit=10`         |
| `domain`    | string  | Filter by region       | `?domain=Sanctum of Rainbow Spirits` |
| `rarity`    | number  | Filter by rarity (4-5) | `?rarity=5`         |
| `sortBy`    | string  | Sort field             | `?sortBy=name`      |
| `sortOrder` | string  | Sort order (asc/desc)  | `?sortOrder=desc`   |
| `details`   | boolean | Include full details   | `?details=true`     |

### Assets

| Method | Endpoint                 | Description          | Auth |
| ------ | ------------------------ | -------------------- | ---- |
| `GET`  | `/v1/assets/:type/:name` | Get character assets | 🔑   |

**Asset Types:** `icon`, `card`, `splash`, `namecard`, `constellation`

---

## Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details on:

-   Code of Conduct
-   Development setup
-   Coding standards
-   Pull request process

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

All Genshin Impact-related intellectual property belongs to **HoYoverse / Cognosphere**. This project is community-made and unaffiliated.

---

<div align="center">

**Made with ❤️ for the Genshin Impact community**

[⬆ Back to Top](#teyvat-api)

</div>
