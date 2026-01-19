# Mesa24/7 — Technical Challenge

Mini marketplace/feed estilo Airbnb para restaurantes, construido con Expo + Expo Router y TanStack Query. Consume data local JSON mediante una Fake API (latencia + error rate) e implementa un baseline de offline (persistencia de cache) y tests (unit, integration y E2E con Maestro).

## Stack

- Expo SDK 54 (development build)
- Expo Router
- React Native
- TanStack Query (con persistencia en AsyncStorage)
- NetInfo (estado de conectividad)
- Zod (validación de DTOs)
- Testing
  - Jest + React Native Testing Library (unit + integration)
  - Maestro (E2E smoke)
## Estructura del proyecto

```txt
app/                         Rutas (Expo Router)
  (tabs)/                    Tabs (Feed/Favoritos/etc.)
  restaurant/[id].tsx        Detail

src/
  components/                Design system (Button, Text, Chip, Skeleton, etc.)
  features/restaurants/      Feature slice (UI + queries + fakeApi + schemas)
    components/              UI (RestaurantCard, FiltersBar, etc.)
    fakeApi.ts               Fake API (latencia/error)
    queries.ts               TanStack Query hooks
    schemas.ts               Zod DTO validation
    type.ts                  Tipos / modelos
  hooks/                     Hooks utilitarios (debounce, online status)
  providers/                 Providers (AppProviders, ThemeModeProvider)
  services/                  queryClient + logger

assets/data/                 JSON local (restaurants, categories, reviews)
__tests__/                   Unit + Integration tests
.maestro/                    E2E flows (smoke.yaml)
docs/                        ADR + AI log
```

## Requisitos (local)

### Node + NPM
- Recomendado: Node 18+ o 20+.
- Verifica:
  - node -v
  - npm -v

### Android Studio (SDK + Emulator)
- Descarga oficial:
  - https://developer.android.com/studio

- Asegura tener instalado desde SDK Manager:
  - Android SDK Platform-Tools
  - Android Emulator
  - Un AVD creado (ej. API 34/35/36)

### ADB (Android SDK Platform-Tools)
- Verifica que ADB esté disponible:
  - adb devices

- Descarga oficial (si lo necesitas aparte):
  - https://developer.android.com/studio/releases/platform-tools

### Java 17 o superior (recomendado para herramientas E2E)
- Verifica:
  - java -version

### Maestro (E2E)
- Windows: guía oficial de instalación:
  - https://docs.maestro.dev/getting-started/installing-maestro/windows

- Releases oficiales (descarga maestro.zip):
  - https://github.com/mobile-dev-inc/maestro/releases

- Verifica:
  - maestro --version

Nota para Windows: si instalas via zip, agrega la carpeta bin de Maestro al PATH del sistema. Luego abre una terminal nueva y vuelve a verificar maestro --version.

## Instalación del proyecto

- Instala dependencias:
  - npm install

## Ejecutar la app en local

### Android (development build)
1) Abre un emulador desde Android Studio.
2) Ejecuta:

- npm run android

Esto hará build e instalará el APK debug en el emulador y levantará Metro.

### iOS (macOS)
- npm run ios

### Web
- npm run web

## Tests

### Unit + Integration (Jest)
- npm test

Para detectar handles abiertos:
- npm test -- --detectOpenHandles

Watch:
- npm run test:watch

CI:
- npm run test:ci

### E2E Smoke (Maestro)

Recomendación: deja Metro corriendo (por ejemplo, mantén npm run android abierto) para que el development build cargue el JS.

1) Verifica que el emulador esté conectado:
- adb devices

2) Instala y abre la app (development build) y deja Metro listo:
- npm run android

3) En otra terminal, corre E2E:
- npm run e2e

El flow se encuentra en:
- .maestro/smoke.yaml

Selectores estables:
- Favorite toggle: testID/accessibilityLabel "favorite-toggle"
- Cards: testID/accessibilityLabel "restaurant-card-<id>"

## Funcionalidades implementadas

### Feed (Marketplace)
- Lista tipo card con imagen, nombre, categorías/tags, rating, price range, open now (mock), distancia (mock)
- Search dentro del feed
- Filtros (chips): category, price range, open now
- Sorting: recommended, rating, nearby
- Pagination (infinite scroll) con useInfiniteQuery
- Pull-to-refresh
- Estados UX:
  - skeleton inicial
  - empty state
  - error state + retry
  - loading para next page

### Detail (/restaurant/[id])
- Hero + info clave
- Secciones (about, reviews mock, hours mock)
- CTA “Reserve” (mock)
- Favoritos consistentes con el feed

### Favoritos (optimistic update)
- Mutación con update optimista y rollback si falla
- Se refleja en Feed y Detail

### Offline baseline (mínimo esperado)
- Persistencia del cache de TanStack Query en AsyncStorage
- Si la API falla (simulando offline):
  - banner “No connection, showing saved data”
  - navegación usando cache (feed -> detail -> back)
  - retry action

## Performance notes

Aplicado:
- Lista eficiente con keys estables
- Memoización en componentes/hot paths para evitar re-renders obvios
- Separación de UI state vs server state para limitar renders

Escalado a miles de items:
- Ajustar windowing y batch (FlashList o tuning de FlatList)
- Cache por id y precarga de detalle
- Placeholders/caching de imágenes
- División de componentes y memoización consistente

## Nice-to-have (no terminado) y por qué
- Release build para E2E sin depender de Metro (prioridad: funcionalidad core)
- Artifacts/reportes E2E en CI (prioridad: entregar baseline completo)
- “Last updated” visible en UI (prioridad: UX core)
- Mayor cobertura de tests de mutación optimista (prioridad: smoke E2E)

## Self-evaluation
- UX states completos (loading/error/empty/retry) y manejo de paginación
- Fundación técnica consistente (Router + Query + persistencia)
- Tests representativos (unit + integration + e2e smoke)
- Separación por capas y feature slice con trade-offs documentados

## Documentación

- ADR: docs/adr.md
- AI usage: docs/ai-log.md


---

## Comandos rápidos

```bash
npm install
npm run android
npx expo start --dev-client
npm test -- --detectOpenHandles
npm run e2e
```
