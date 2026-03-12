# Wedding Memory Vault Architecture

## Product Scope

This feature adds one shared Wedding Memory Vault system with two entry points:

- KBZPay mini app for couple/admin management
- Public mobile webpage for guests scanning a QR code

Both entry points use the same service layer, the same backend API contract, and the same AppCube data model. Guests never need KBZPay login. Admin moderation stays inside the mini app.

## System Architecture

```text
KBZPay Mini App (Couple/Admin)
        |
        v
Shared Service Layer
        |
        v
Backend API
        |
        v
AppCube Database

Public Guest Upload Webpage
        |
        v
Shared Service Layer
        |
        v
Backend API
        |
        v
AppCube Database
```

## AppCube Database Design

### MemoryVault

Primary record for one wedding memory vault.

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| vaultId | Text | Yes | Primary business key |
| ownerUserId | Text | Yes | Couple/admin owner |
| weddingId | Text | No | Optional relation to existing wedding flow |
| coupleName | Text | Yes | Display name |
| title | Text | Yes | Public header title |
| description | Text Area | No | Welcome copy |
| coverPhotoUrl | Text | No | Hero image |
| weddingDate | Date | No | Display and sorting |
| venueName | Text | No | Venue display |
| location | Text | No | City or township |
| publicSlug | Text | Yes | Public route segment |
| publicToken | Text | Yes | Public access token |
| allowGuestUploads | Checkbox | Yes | Gate photo uploads |
| allowGuestWishes | Checkbox | Yes | Gate wishes |
| moderationEnabled | Checkbox | Yes | Controls pending vs approved default |
| status | Picklist | Yes | `draft`, `active`, `archived` |
| createdAt | DateTime | Yes | Audit |
| updatedAt | DateTime | Yes | Audit |

Indexes:

- `vaultId`
- `ownerUserId`
- `publicSlug`
- composite `publicSlug + publicToken + status`

### MemoryPhoto

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| photoId | Text | Yes | Primary business key |
| vaultId | Text | Yes | FK to MemoryVault |
| guestName | Text | No | Guest-entered name |
| uploadedByUserId | Text | No | Admin upload source |
| uploadSource | Picklist | Yes | `guest_web`, `miniapp_admin`, `miniapp_user` |
| title | Text | No | Optional admin title |
| caption | Text Area | No | Guest/admin caption |
| photoUrl | Text | Yes | Original CDN/AppCube file URL |
| thumbnailUrl | Text | No | Optimized image |
| eventDate | Date | No | Optional event grouping |
| moderationStatus | Picklist | Yes | `pending`, `approved`, `rejected` |
| isFavorite | Checkbox | Yes | Admin favorite flag |
| visibleInGallery | Checkbox | Yes | Public gallery gate |
| createdAt | DateTime | Yes | Audit |

Indexes:

- `vaultId`
- `vaultId + moderationStatus`
- `vaultId + isFavorite`

### GuestWish

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| wishId | Text | Yes | Primary business key |
| vaultId | Text | Yes | FK to MemoryVault |
| guestName | Text | Yes | Guest-entered name |
| message | Text Area | Yes | Wish body |
| uploadSource | Picklist | Yes | `guest_web`, `miniapp_admin`, `miniapp_user` |
| moderationStatus | Picklist | Yes | `pending`, `approved`, `rejected` |
| isHighlighted | Checkbox | Yes | Admin highlight flag |
| visibleToGuests | Checkbox | Yes | Public list gate |
| createdAt | DateTime | Yes | Audit |

Indexes:

- `vaultId`
- `vaultId + moderationStatus`
- `vaultId + isHighlighted`

### VaultAccessLog

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| accessLogId | Text | Yes | Primary business key |
| vaultId | Text | Yes | FK to MemoryVault |
| accessType | Picklist | Yes | `open_page`, `upload_photo`, `submit_wish` |
| guestName | Text | No | Optional attribution |
| deviceInfo | Text Area | No | User agent snapshot |
| ipHash | Text | No | Hashed IP only |
| success | Checkbox | Yes | Access outcome |
| createdAt | DateTime | Yes | Audit |

## Relationships

```text
MemoryVault
 ├── MemoryPhoto
 ├── GuestWish
 └── VaultAccessLog
```

Foreign keys:

- `MemoryPhoto.vaultId -> MemoryVault.vaultId`
- `GuestWish.vaultId -> MemoryVault.vaultId`
- `VaultAccessLog.vaultId -> MemoryVault.vaultId`

## Public URL and QR Model

Every active vault exposes:

- `publicSlug`
- `publicToken`

Example:

```text
https://memories.everafter.app/v/han-aye-2026?token=abc123xyz
```

Backend validation on every public request:

1. Lookup vault by `publicSlug`
2. Verify `publicToken`
3. Verify `status === active`
4. Verify feature gate: `allowGuestUploads` or `allowGuestWishes`
5. Log request in `VaultAccessLog`

QR generation flow:

1. Couple creates vault in mini app
2. Backend generates `publicSlug`
3. Backend generates secure random `publicToken`
4. Backend creates public URL
5. Backend generates QR PNG/SVG for that URL
6. Couple shares the guest link through external QR/print workflows if needed

## Backend API Contract

### Vault Endpoints

- `POST /api/memory-vaults`
- `GET /api/memory-vaults/:vaultId`
- `GET /api/memory-vaults/by-owner/:ownerUserId`
- `PATCH /api/memory-vaults/:vaultId`
### Public Guest Endpoints

- `GET /api/public/vault/:publicSlug?token=...`
- `POST /api/public/vault/:publicSlug/photos`
- `POST /api/public/vault/:publicSlug/wishes`

### Admin Photo Endpoints

- `GET /api/memory-vaults/:vaultId/photos`
- `PATCH /api/memory-vaults/:vaultId/photos/:photoId/moderation`
- `PATCH /api/memory-vaults/:vaultId/photos/:photoId/favorite`
- `DELETE /api/memory-vaults/:vaultId/photos/:photoId`

### Admin Wish Endpoints

- `GET /api/memory-vaults/:vaultId/wishes`
- `PATCH /api/memory-vaults/:vaultId/wishes/:wishId/moderation`
- `PATCH /api/memory-vaults/:vaultId/wishes/:wishId/highlight`
- `DELETE /api/memory-vaults/:vaultId/wishes/:wishId`

## Example Payloads

Create vault request:

```json
{
  "ownerUserId": "user-001",
  "coupleName": "Han & Aye",
  "title": "Han & Aye Wedding Memories",
  "description": "A shared wedding memory vault for our special day.",
  "weddingDate": "2026-12-10",
  "venueName": "Sedona Hotel",
  "location": "Yangon",
  "allowGuestUploads": true,
  "allowGuestWishes": true,
  "moderationEnabled": true
}
```

Create vault response:

```json
{
  "vaultId": "vault-001",
  "publicSlug": "han-aye-2026",
  "publicToken": "abc123xyz",
  "publicUrl": "https://memories.everafter.app/v/han-aye-2026?token=abc123xyz",
  "status": "active"
}
```

Public photo upload request:

```json
{
  "token": "abc123xyz",
  "guestName": "Su Su",
  "caption": "Beautiful wedding!",
  "photoUrl": "https://cdn.example.com/uploads/photo-123.jpg"
}
```

Public wish submit request:

```json
{
  "token": "abc123xyz",
  "guestName": "Ko Min",
  "message": "Wishing you both a happy married life."
}
```

Moderation update request:

```json
{
  "moderationStatus": "approved"
}
```

Public vault response:

```json
{
  "vault": {
    "vaultId": "vault-001",
    "coupleName": "Han & Aye",
    "title": "Han & Aye Wedding Memories",
    "description": "A shared wedding memory vault for our special day.",
    "coverPhotoUrl": "https://cdn.example.com/covers/vault-001.jpg",
    "weddingDate": "2026-12-10",
    "venueName": "Sedona Hotel",
    "location": "Yangon",
    "allowGuestUploads": true,
    "allowGuestWishes": true,
    "moderationEnabled": true,
    "status": "active",
    "publicSlug": "han-aye-2026"
  },
  "galleryPhotos": [],
  "highlightedWishes": []
}
```

## Security and Token Rules

### Public Guest Flow

- No login required
- Token required on all guest API requests
- Token must be compared server-side, never trusted from client state
- Public endpoints must reject archived or draft vaults
- Public endpoints must reject disabled upload features
- Rate limit per device/IP hash
- File uploads must pass MIME and size validation before AppCube storage write

### Admin Mini App Flow

- Authenticated KBZPay user required
- Backend verifies `ownerUserId` or admin role against vault owner
- Only owner/admin can moderate, delete, or refresh token
- Token refresh invalidates older QR links immediately

## Moderation Rules

- If `moderationEnabled = true`:
  - guest photos default to `pending`
  - guest wishes default to `pending`
  - only approved content is public
- If `moderationEnabled = false`:
  - guest photos default to `approved`
  - guest wishes default to `approved`

Admin actions:

- approve
- reject
- favorite photo
- highlight wish
- delete content

## Frontend Module Structure

```text
src/
  features/
    memory-vault/
      components/
        MemoryVaultHeader.tsx
        MemoryVaultStats.tsx
        PhotoGrid.tsx
        WishList.tsx
        ModerationTabs.tsx
      pages/
        MemoryVaultDashboardPage.tsx
        MemoryVaultPhotosPage.tsx
        MemoryVaultWishesPage.tsx
      services/
        memoryVaultApi.contract.ts
        memoryVaultService.ts
        publicMemoryVaultService.ts
        memoryVaultMapper.ts
      types/
        memoryVaultTypes.ts
      utils/
        memoryVaultHelpers.ts
      mock/
        mockMemoryVaultData.ts
      MemoryVaultFeature.tsx

    public-memory-vault/
      components/
        PublicVaultHeader.tsx
        GuestPhotoUploadForm.tsx
        GuestWishForm.tsx
        PublicPhotoGallery.tsx
      pages/
        PublicMemoryVaultPage.tsx
```

## Mini App Modules

### `/memory-vault`

- cover image
- couple name
- wedding date
- QR preview
- counts for photos, wishes, favorites
- actions to open moderation screens

### `/memory-vault/photos`

- moderation tabs
- photo grid
- approve, reject, favorite, delete

### `/memory-vault/wishes`

- moderation tabs
- wish list
- approve, reject, highlight, delete

## Public Webpage Module

### `/v/:publicSlug`

Mobile-first single-page guest flow:

- Header
- Upload photo form
- Leave a wish form
- Approved gallery
- Approved wishes

UX constraints:

- no login
- no KBZPay dependency
- very few fields
- large tap targets
- fast success feedback

## Shared Service Layer

Service responsibilities:

- keep one typed contract for both surfaces
- isolate fetch/auth concerns
- map AppCube records to product models
- preserve a clear seam between UI and backend transport

Current scaffold behavior:

- if `VITE_MEMORY_VAULT_API_BASE_URL` exists, services call the real backend
- if missing, services use local mock state so product flows are still demoable

## Backend Endpoint Implementation Notes

Recommended backend modules:

```text
backend/
  src/
    modules/memory-vault/
      controllers/
        memoryVault.controller.ts
        publicMemoryVault.controller.ts
      services/
        memoryVault.service.ts
        moderation.service.ts
        qr.service.ts
        appcubeMemoryVault.repository.ts
      validators/
        memoryVault.schemas.ts
      routes/
        memoryVault.routes.ts
```

Controller boundaries:

- public controller: token-validated guest requests
- admin controller: authenticated owner/admin actions
- service layer: business rules, moderation defaults, token rotation, visibility flags
- repository: AppCube CRUD only

## MVP Implementation Order

1. Create AppCube objects and indexes.
2. Build backend repository that reads/writes the five objects.
3. Implement vault create/read/update and QR generation.
4. Implement public vault read endpoint with token validation.
5. Implement guest photo and wish submit endpoints.
6. Implement admin photo and wish moderation endpoints.
7. Implement mini app dashboard and moderation screens.
8. Implement public mobile page with upload and wish forms.
9. Add access logging, rate limiting, file validation, and analytics.
10. Add projector wall, slideshow mode, and album export later.

## MVP Deliverables

Must ship in MVP:

- create vault
- generate public link and QR
- guest photo upload
- guest wish submission
- admin moderation
- approved public gallery
- approved wishes list

Later:

- live memory wall
- AI-generated wedding story
- slideshow mode
- guest reactions
- downloadable album
