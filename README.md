# 🛍️ API de Productos - Prueba Técnica Backend

API RESTful desarrollada con NestJS, PostgreSQL y Prisma para gestión de productos.

## 🚀 Características

- ✅ CRUD completo de productos
- ✅ Validación de DTOs con class-validator
- ✅ Sistema de excepciones global
- ✅ Soft delete
- ✅ Paginación
- ✅ Pruebas unitarias con Jest
- ✅ Documentación Swagger/OpenAPI
- ✅ Docker y Docker Compose
- ✅ CI/CD con GitHub Actions

## 🛠️ Tecnologías

- **NestJS** v11 - Framework backend
- **TypeScript** v5 - Lenguaje
- **Prisma** v6 - ORM
- **PostgreSQL** v16 - Base de datos
- **Jest** - Testing
- **Swagger** - Documentación API
- **Docker** - Containerización

## 📦 Instalación

### Requisitos

- Node.js >= 20
- pnpm >= 8
- Docker y Docker Compose

### Setup

```bash
# Instalar dependencias
pnpm install

# Configurar variables de entorno
cp .env.example .env

# Levantar PostgreSQL
docker-compose up -d

# Ejecutar migraciones
pnpm exec prisma migrate dev

# Generar Prisma Client
pnpm exec prisma generate
```

## 🚀 Ejecución

### Opción 1: Con Docker Compose (Recomendado - más fácil)

```bash
# Levantar todo (PostgreSQL + API)
docker-compose up

# O en segundo plano
docker-compose up -d

# Ver logs
docker-compose logs -f app
```

**Nota:** El `docker-compose.yml` tiene credenciales hardcodeadas para **desarrollo local** únicamente. Esto facilita que cualquiera pueda clonar el repo y ejecutar `docker-compose up` sin configuración adicional. En producción, usar variables de entorno o AWS Secrets Manager.

### Opción 2: Desarrollo local

```bash
# Asegúrate de que PostgreSQL esté corriendo
docker-compose up -d postgres

# Inicia la app en modo desarrollo
pnpm run start:dev
```

La API estará en: **http://localhost:3000**

Swagger docs: **http://localhost:3000/api/docs**

## 📡 Endpoints

| Método   | Ruta             | Descripción                 |
| -------- | ---------------- | --------------------------- |
| `GET`    | `/health`        | Health check                |
| `GET`    | `/productos`     | Listar productos (paginado) |
| `GET`    | `/productos/:id` | Obtener producto            |
| `POST`   | `/productos`     | Crear producto              |
| `PATCH`  | `/productos/:id` | Actualizar producto         |
| `DELETE` | `/productos/:id` | Eliminar producto (soft)    |

### Ejemplo: Crear producto

```bash
curl -X POST http://localhost:3000/productos \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Laptop HP",
    "precio": 999.99,
    "stock": 15
  }'
```

### Ejemplo: Listar con paginación

```bash
curl "http://localhost:3000/productos?page=1&limit=10"
```

## 🧪 Testing

```bash
# Tests unitarios
pnpm run test

# Test coverage
pnpm run test:cov

# Tests e2e
pnpm run test:e2e
```

**Cobertura actual:** 13 tests unitarios pasando con validaciones de negocio.

## 📁 Estructura del Proyecto

```
src/
├── common/              # Compartido
│   ├── dto/            # DTOs comunes (paginación)
│   ├── exceptions/     # Excepciones personalizadas
│   ├── filters/        # Filtros globales
│   └── interfaces/     # Interfaces compartidas
├── health/             # Health check
├── prisma/             # Módulo de Prisma
├── productos/          # Módulo de productos
│   ├── dto/           # DTOs de request/response
│   ├── productos.controller.ts
│   ├── productos.service.ts
│   ├── productos.service.spec.ts
│   └── productos.module.ts
├── app.module.ts
└── main.ts
```

## 🏗️ Arquitectura

### Estructura de Carpetas

Elegí una estructura **plana y modular** por las siguientes razones:

- **Simplicidad**: Para un CRUD de productos, una estructura plana es más fácil de navegar
- **Separación de responsabilidades**: `common/` contiene código compartido, cada módulo (`productos/`, `prisma/`) tiene responsabilidad única
- **Escalabilidad**: Si el proyecto crece, es fácil migrar a `modules/` o arquitectura hexagonal
- **Estándar NestJS**: Sigue las convenciones de la documentación oficial

Para proyectos enterprise más grandes, consideraría:

- Arquitectura hexagonal (domain, application, infrastructure)
- CQRS para operaciones complejas
- Event-driven architecture

## 🔒 Validaciones de Negocio

1. **No permite productos con nombres duplicados** (409 Conflict) - tanto en create como en update
2. **No permite eliminar productos con stock** (400 Bad Request)
3. **Soft delete** - Productos eliminados se marcan, no se borran

## ☁️ Despliegue

### Docker

```bash
docker build -t productos-api .
docker run -p 3000:3000 \
  -e DATABASE_URL="postgresql://..." \
  productos-api
```

### Recomendaciones para AWS

Para un despliegue en producción, recomendaría:

- **ECS (Fargate)**: Para ejecutar contenedores sin gestionar servidores
- **RDS PostgreSQL**: Base de datos gestionada con backups automáticos
- **Secrets Manager**: Para almacenar DATABASE_URL y otras credenciales de forma segura
- **CloudWatch**: Para logs y monitoreo de métricas
- **Application Load Balancer**: Para distribución de tráfico y health checks

**Nota sobre Terraform:** No incluí la configuración de infraestructura como código (IaC) con Terraform por limitaciones de tiempo en la prueba técnica. Sin embargo, para un entorno productivo, sería esencial para:

- Versionado de infraestructura
- Reproducibilidad de ambientes
- Gestión de múltiples entornos (dev, staging, prod)

**Despliegue sin Terraform:** Al estar completamente dockerizada, la aplicación puede desplegarse fácilmente en:

- **EC2**: Con Docker instalado, simplemente pull de la imagen y run
- **Cualquier VPS**: DigitalOcean, Linode, etc.
- **Docker Swarm** o **Kubernetes** para orchestration

## 🔄 CI/CD

GitHub Actions ejecuta automáticamente:

- ✅ Linter (ESLint)
- ✅ Tests unitarios
- ✅ Coverage report
- ✅ Build verification

Ver [.github/workflows/ci.yml](.github/workflows/ci.yml)

## 🤝 Decisiones Técnicas

### ¿Por qué Prisma sobre TypeORM?

- Mejor type safety
- Developer experience superior
- Migraciones más claras

### Sistema de excepciones

- `AppException` para errores de negocio
- `AllExceptionsFilter` captura todo
- Errores no manejados → 500 genérico (seguridad)

### Soft Delete

- Mejor para auditoría
- Recuperación de datos
- Integridad referencial

## 📚 Scripts Disponibles

```bash
pnpm run start:dev       # Desarrollo con hot-reload
pnpm run build          # Build para producción
pnpm run test           # Tests unitarios
pnpm run test:cov       # Coverage
pnpm run lint           # ESLint
pnpm run format         # Prettier
```

## 👤 Autor

**Jesús Carrascal**

Prueba técnica para Homepower - Desarrollador Backend Semi-Senior
