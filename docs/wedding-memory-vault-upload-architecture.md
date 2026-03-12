# Wedding Memory Vault Upload Architecture

## System Design

```text
Guest Device
  -> Public Memory Vault Page (/v/:publicSlug?token=...)
  -> Backend validates vault + token + rate limits
  -> Backend issues signed upload URL
  -> Browser uploads original file directly to object storage
  -> Browser calls finalize endpoint with metadata
  -> Backend stores metadata in AppCube
  -> Moderation queue decides gallery visibility

Couple/Admin Mini App
  -> Backend API
  -> AppCube metadata records
```

Core rule:

- image bytes never pass through the main application server
- AppCube stores metadata only
- object storage stores originals and derived images

## Object Storage Strategy

Recommended bucket layout:

```text
memory-vault/{vaultId}/photos/{photoId}/original.jpg
memory-vault/{vaultId}/photos/{photoId}/medium.jpg
memory-vault/{vaultId}/photos/{photoId}/thumb.jpg
```

Storage roles:

- `original`: archival source asset
- `medium`: detail modal / expanded viewer
- `thumb`: public gallery grid

Recommended runtime:

- S3-compatible object storage
- CDN in front of bucket
- signed PUT URLs for upload
- lifecycle rules for abandoned partial uploads

## AppCube Schema

### MemoryVault

| Field | Type | Required |
| --- | --- | --- |
| vaultId | Text | Yes |
| ownerUserId | Text | Yes |
| publicSlug | Text | Yes |
| publicToken | Text | Yes |
| coupleName | Text | Yes |
| title | Text | Yes |
| allowGuestUploads | Checkbox | Yes |
| moderationEnabled | Checkbox | Yes |
| status | Picklist | Yes |
| createdAt | DateTime | Yes |
| updatedAt | DateTime | Yes |

Status values:

- `draft`
- `active`
- `archived`

### MemoryPhoto

| Field | Type | Required |
| --- | --- | --- |
| photoId | Text | Yes |
| vaultId | Text | Yes |
| guestName | Text | No |
| uploadSource | Picklist | Yes |
| caption | Text Area | No |
| storageKey | Text | Yes |
| originalUrl | Text | Yes |
| mediumUrl | Text | No |
| thumbnailUrl | Text | No |
| mimeType | Text | No |
| fileSizeBytes | Number | No |
| imageWidth | Number | No |
| imageHeight | Number | No |
| imageHash | Text | No |
| duplicateStatus | Picklist | Yes |
| duplicateOfPhotoId | Text | No |
| moderationStatus | Picklist | Yes |
| isFavorite | Checkbox | Yes |
| visibleInGallery | Checkbox | Yes |
| createdAt | DateTime | Yes |

`uploadSource`:

- `guest_web`
- `miniapp_admin`
- `miniapp_user`

`duplicateStatus`:

- `unique`
- `suspected_duplicate`
- `confirmed_duplicate`

`moderationStatus`:

- `pending`
- `approved`
- `rejected`

Indexes:

- `vaultId`
- `vaultId + moderationStatus`
- `vaultId + imageHash`
- `vaultId + duplicateStatus`

### GuestWish

| Field | Type | Required |
| --- | --- | --- |
| wishId | Text | Yes |
| vaultId | Text | Yes |
| guestName | Text | Yes |
| message | Text Area | Yes |
| uploadSource | Picklist | Yes |
| moderationStatus | Picklist | Yes |
| createdAt | DateTime | Yes |

### UploadSession or VaultAccessLog

| Field | Type | Required |
| --- | --- | --- |
| accessLogId | Text | Yes |
| vaultId | Text | Yes |
| actionType | Picklist | Yes |
| deviceFingerprint | Text | No |
| ipHash | Text | No |
| guestName | Text | No |
| success | Checkbox | Yes |
| failureReason | Text | No |
| createdAt | DateTime | Yes |

`actionType`:

- `open_page`
- `request_upload_url`
- `finalize_upload`
- `submit_wish`

## Backend API Design

### Public Access

- `GET /api/public/vault/:publicSlug?token=...`
- `POST /api/public/vault/:publicSlug/request-upload-url`
- `POST /api/public/vault/:publicSlug/finalize-photo-upload`
- `POST /api/public/vault/:publicSlug/wishes`

### Admin

- `GET /api/memory-vaults/:vaultId/photos`
- `PATCH /api/memory-vaults/:vaultId/photos/:photoId/moderation`
- `PATCH /api/memory-vaults/:vaultId/photos/:photoId/favorite`
- `DELETE /api/memory-vaults/:vaultId/photos/:photoId`

## API Contracts

### Request Upload URL

```json
{
  "token": "abc123xyz",
  "guestName": "Su Su",
  "fileName": "IMG_1234.jpg",
  "mimeType": "image/jpeg",
  "fileSizeBytes": 824221,
  "honeypot": ""
}
```

Response:

```json
{
  "photoId": "photo-001",
  "uploadUrl": "https://storage.example.com/signed-upload-url",
  "storageKey": "memory-vault/vault-001/photos/photo-001/original.jpg",
  "publicFileUrl": "https://cdn.example.com/memory-vault/vault-001/photos/photo-001/original.jpg",
  "expiresInSeconds": 300
}
```

### Finalize Upload

```json
{
  "token": "abc123xyz",
  "photoId": "photo-001",
  "guestName": "Su Su",
  "caption": "Beautiful ceremony!",
  "storageKey": "memory-vault/vault-001/photos/photo-001/original.jpg",
  "originalUrl": "https://cdn.example.com/memory-vault/vault-001/photos/photo-001/original.jpg",
  "mimeType": "image/jpeg",
  "fileSizeBytes": 824221,
  "imageWidth": 1200,
  "imageHeight": 1600,
  "imageHash": "sha256-xyz"
}
```

Response:

```json
{
  "photoId": "photo-001",
  "moderationStatus": "pending",
  "duplicateStatus": "unique",
  "message": "Photo uploaded successfully."
}
```

## Backend Logic

### `request-upload-url`

Must:

1. validate `publicSlug` + `token`
2. verify vault is `active`
3. verify `allowGuestUploads`
4. enforce MIME and size checks before signing
5. enforce rate limits by device fingerprint and IP hash
6. reject non-empty honeypot
7. generate `photoId`
8. generate signed object-storage PUT URL
9. store short-lived pending upload session
10. log action in `VaultAccessLog`

### `finalize-photo-upload`

Must:

1. validate vault + token again
2. verify pending upload session exists and is unexpired
3. optionally HEAD object in storage to verify presence
4. derive `moderationStatus`
5. compare `imageHash` against recent same-vault uploads
6. set `duplicateStatus`
7. store metadata in `MemoryPhoto`
8. remove pending upload session
9. log finalize action

### `submit-wish`

Must:

1. validate vault + token
2. enforce rate limit and honeypot
3. derive moderation status
4. write `GuestWish`
5. log action

## Client Upload Flow

1. Guest opens `/v/:publicSlug?token=...`
2. Public page fetches vault data and upload rules
3. Guest selects image
4. Browser compresses client-side to max `1600px` width and target under `1.5MB`
5. Browser computes SHA-256 hash
6. Browser requests signed upload URL
7. Browser uploads optimized image directly to storage
8. Browser calls finalize endpoint with metadata and hash
9. Success state shows moderation-aware message

## Anti-Spam

Required:

- valid token
- honeypot field
- device fingerprint + IP hash rate limiting
- max `10` photo uploads per device per `10` minutes
- max `3` wishes per device per `5` minutes

Optional escalation:

- CAPTCHA only after suspicious activity
- temporary per-device cooldown
- deny-list for abusive hashes or IP patterns

## Duplicate Prevention

When upload finalizes:

- compute or accept `imageHash`
- compare recent same-vault hashes
- if exact hash match, mark as `suspected_duplicate`
- set `duplicateOfPhotoId`
- do not auto-delete; let admin moderate

## Image Optimization

Client-side:

- resize to max width `1600px`
- preserve aspect ratio
- JPEG/WebP compression target under `1.5MB`

Gallery behavior:

- grid loads `thumbnailUrl`
- lightbox/details load `mediumUrl`
- original only for download/full-resolution actions

## Service Layer Structure

```text
src/services/memoryVault/
  types.ts
  memoryVaultService.ts
  publicUploadService.ts
  imageProcessing.ts
```

Important functions:

- `getPublicVault()`
- `requestUploadUrl()`
- `uploadFileToSignedUrl()`
- `finalizePhotoUpload()`
- `submitGuestWish()`
- `getVaultPhotos()`
- `moderatePhoto()`
- `favoritePhoto()`
- `deletePhoto()`

## Frontend Files

Public flow:

- `src/features/public-memory-vault/pages/PublicMemoryVaultPage.tsx`
- `src/features/public-memory-vault/components/GuestPhotoUploadForm.tsx`
- `src/features/public-memory-vault/components/GuestWishForm.tsx`
- `src/features/public-memory-vault/components/PublicPhotoGallery.tsx`

Shared contracts:

- `src/services/memoryVault/types.ts`
- `src/services/memoryVault/publicUploadService.ts`
- `src/services/memoryVault/imageProcessing.ts`

## Error Handling

Map server failures to clean guest messages:

- invalid token -> `This memory vault link is invalid or has expired.`
- inactive vault -> `Uploads are not open for this event right now.`
- uploads disabled -> `The couple has paused guest photo uploads.`
- oversized file -> `Please choose a smaller image.`
- unsupported MIME -> `Only JPG, PNG, and WebP images are supported.`
- expired signed URL -> `Your upload took too long. Please choose the photo again.`
- duplicate detected -> `Photo uploaded. It looks similar to an earlier upload and was flagged for review.`
- rate limit -> `Too many uploads in a short time. Please wait a few minutes.`

## Implementation Order

1. Add AppCube fields and indexes.
2. Implement storage signer endpoint.
3. Implement pending-upload session store.
4. Implement finalize endpoint and duplicate detection.
5. Implement public page upload form with client-side image prep.
6. Implement admin moderation against the new metadata model.
7. Add derived thumbnail/medium generation worker.
8. Add abuse monitoring and CAPTCHA escalation.
