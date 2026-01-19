# ADR — Mesa 24/7 (Expo + Expo Router + TanStack Query)

Este documento resume decisiones clave (3–5) tomadas para construir una base sólida, testeable y escalable para el mini marketplace del reto.

---

## ADR-001 — Estructura por capas (UI / domain / data) y por feature

### Decisión
Organizar el proyecto con Expo Router en `app/` (rutas/pantallas) y el resto del código en `src/`, priorizando **feature-first** para restaurantes y un mini design system compartido.

### Estructura resultante
- `app/` → navegación y composición de pantallas (Expo Router)
- `src/features/restaurants/` → data/domain/UI del feature
  - `fakeApi.ts`, `schemas.ts`, `queries.ts`, `favoritesStore.ts`, `components/*`
- `src/components/` → UI base reutilizable (Button/Text/Chip/Skeleton/ErrorState/Screen)
- `src/services/` → infraestructura compartida (queryClient, logger)
- `assets/data/` → JSON local (restaurants, categories, reviews)

### Motivación
- Separación clara de responsabilidades.
- Facilita crecer por módulos sin “carpetas globales” gigantes.
- Tests más simples (funciones, hooks, screens).

### Trade-offs
- Puede duplicar estructura si hay muchos features; mitigable con convenciones de naming y boundaries.

---

## ADR-002 — Estado: TanStack Query para server-state, UI local para interacción

### Decisión
- Usar **TanStack Query** como fuente de verdad para “server state” (aunque el backend sea fake).
- Mantener **UI state local** para:
  - input de búsqueda
  - filtros (chips)
  - ordenamiento (sort)
  - estados visuales/transitorios

### Motivación
- TanStack Query aporta cache, invalidation, retries, persistencia y consistencia entre pantallas.
- UI state local es simple y reactivo para inputs.

### Consecuencia
- Feed, detail y favoritos quedan sincronizados vía query cache + invalidations/optimistic updates.
- Favoritos se implementan con mutation y rollback.

---

## ADR-003 — Data layer: Fake API con latencia/error aleatorio + validación Zod

### Decisión
Implementar un `fakeApi` que simule condiciones reales:
- Latencia aleatoria (200–800ms)
- Error rate aleatorio (~10–15%)
- Endpoints:
  - `listRestaurants({ page, q, filters, sort })`
  - `getRestaurant(id)`
  - `toggleFavorite(id)`

Validar DTOs con **Zod** (y mapear a domain model si aplica).

### Motivación
- Obliga a diseñar UX states robustos (loading/empty/error/retry).
- Permite testear flows bajo fallas.
- Zod evita “data shape bugs” silenciosos.

### Trade-offs
- En producción se reemplaza `fakeApi` por un cliente HTTP real sin tocar la UI (contrato estable).

---

## ADR-004 — Networking + caching: InfiniteQuery, invalidación y políticas

### Decisión
- Paginación del feed con `useInfiniteQuery`.
- Pull-to-refresh con `refetch`.
- Invalidation:
  - al `toggleFavorite`, actualizar optimísticamente el cache y luego invalidar lo mínimo necesario para consistencia.

Políticas:
- `staleTime` moderado en feed (evita refetch inmediato al volver).
- Detail con `staleTime` similar o mayor (cambia menos).

### Convención de error handling
- `ErrorState` reutilizable con botón “Retry”.
- Si existe cache, la navegación y UI deben seguir funcionando aunque el API falle.

### Trade-offs
- Con data local puede parecer “overkill”, pero el reto busca fundación de sistema real.

---

## ADR-005 — Offline resilience mínimo: persistencia de cache + banner + continuidad

### Decisión
Implementar baseline “offline-resilient”:
- Persistencia del cache de TanStack Query en **AsyncStorage**.
- Cuando el API falla (offline simulado):
  - banner: “No connection, showing saved data”
  - permitir navegar con cache (feed → detail → back)
  - retry disponible

### Edge cases considerados
- Conectividad cae mid-session: se mantiene UX con cache.
- Primera corrida offline sin cache: mostrar error/empty + retry.

### Trade-offs
No es offline-first completo:
- No hay background sync real.
- No hay cola persistente de mutations.
- “Last updated” visible queda como nice-to-have.

---

## Observability (stub) + escalamiento a producción

### Decisión
Definir un `logger` central (`src/services/logger.ts`) como interfaz/stub para:
- logs estructurados
- futura integración con Sentry/Crashlytics
- breadcrumbs (requests, retries, errors)

### Cómo lo escalaría a producción (5–10 bullets)
1. CI: lint + typecheck + unit/integration + build de preview.
2. E2E en CI con emulador Android y/o Maestro Cloud.
3. Releases con EAS Build + EAS Submit (Android/iOS).
4. Feature flags (remote config) para rollouts progresivos.
5. Observability real: Sentry/Crashlytics + tracing básico.
6. Métricas de performance: startup time, list jank, frame drops.
7. Contract tests del API (OpenAPI/Zod schemas compartidos).
8. Offline ampliado: cola de mutations + retry/backoff persistente.
9. Modularización por dominios (restaurants, orders, profile) con boundaries claros.
10. Seguridad: env separation, secrets management, code signing.

---
