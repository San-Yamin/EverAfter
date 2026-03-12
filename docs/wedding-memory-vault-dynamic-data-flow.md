# Wedding Memory Vault Dynamic Data Flow

## Source of Truth

Use `Wedding` as the canonical entity for:

- `coupleName`
- `brideName`
- `groomName`
- `weddingDate`
- `venueName`
- `location`
- `coverPhotoUrl`

`MemoryVault` stores:

- `vaultId`
- `weddingId`
- `ownerUserId`
- `publicSlug`
- `publicToken`
- `title`
- `status`
- `allowGuestUploads`
- `allowGuestWishes`
- `moderationEnabled`
- `createdAt`
- `updatedAt`

Frontend receives a hydrated vault response where wedding fields are resolved from the linked `Wedding` record.

## Implemented Files

- `src/services/memoryVault/types.ts`
- `src/services/memoryVault/weddingService.ts`
- `src/services/memoryVault/dynamicWeddingHelpers.ts`
- `src/services/memoryVault/appcubeMemoryVaultDataSource.ts`
- `src/services/memoryVault/memoryVaultService.ts`
- `src/services/memoryVault/publicUploadService.ts`
- `src/features/memory-vault/MemoryVaultFeature.tsx`

## Title Generation

Implemented in `src/services/memoryVault/dynamicWeddingHelpers.ts`.

Rules:

1. if `wedding.coupleName` exists, use it
2. else if `groomName` and `brideName` exist, use `{groomFirstName} & {brideFirstName} Wedding Memories`
3. else fallback to `${ownerDisplayName}'s Wedding Memories`
4. final fallback is `Wedding Memories`

## Service Resolution Order

For both admin and public flows:

1. use `VITE_MEMORY_VAULT_API_BASE_URL` backend if configured
2. else use direct AppCube datasource if `VITE_APPCUBE_BASE_URL` and token are configured
3. else fall back to the mock store for local scaffold behavior

## Public Response Contract

`GET /api/public/vault/:publicSlug?token=...` should resolve and return:

- `vault.coupleName`
- `vault.brideName`
- `vault.groomName`
- `vault.title`
- `vault.weddingDate`
- `vault.venueName`
- `vault.location`
- `vault.coverPhotoUrl`
- `vault.allowGuestUploads`
- `vault.allowGuestWishes`

The current public UI already reads those values dynamically from the backend response.
