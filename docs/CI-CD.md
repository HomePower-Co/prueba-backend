# Pipeline de CI/CD

## ¿Qué hace?

El pipeline de GitHub Actions ejecuta automáticamente pruebas y validaciones en cada push o pull request.

## Flujo del Pipeline

### 1. Trigger

Se ejecuta en:

- Cada push a cualquier rama
- Cada pull request

### 2. Pasos

**Setup del entorno:**

- Checkout del código
- Instala Node.js 20 y pnpm
- Instala dependencias (`pnpm install --frozen-lockfile`)

**Preparación:**

- Genera Prisma Client para los tipos de TypeScript

**Validaciones:**

- **Linter** (`pnpm run lint`): Verifica estándares de código
- **Tests** (`pnpm run test`): Ejecuta tests unitarios con Jest
- **Coverage** (`pnpm run test:cov`): Genera reporte de cobertura

## Decisiones técnicas

### ¿Por qué NO levanto PostgreSQL en el CI?

Los tests son **unitarios** y usan mocks de PrismaService, no necesitan base de datos real. Esto hace el pipeline:

- Más rápido (~2 min vs ~5 min)
- Más simple
- Sin dependencias externas

Si tuviera tests de integración o E2E, ahí sí necesitaría levantar PostgreSQL como service.

### ¿Por qué generar Prisma Client si no uso BD?

Porque TypeScript necesita los tipos generados (`Producto`, etc.) para que el código compile. Sin generar el cliente, los imports fallan.

## Resultado

Si todo pasa: ✅ Verde en GitHub
Si algo falla: ❌ Rojo con logs detallados del error

El objetivo es detectar problemas antes de mergear a main.

## Nota

Esta es una **pipeline básica** enfocada en validación de código. Está diseñada para ser extensible y podría mejorarse con:

- Build y push de imagen Docker a ECR
- Tests E2E con base de datos real
- Deploy automático a AWS ECS/Fargate
- Provisión de infraestructura con Terraform (RDS, Security Groups, etc.)
- Análisis de seguridad (SAST/DAST)
- Notificaciones (Slack, email)
