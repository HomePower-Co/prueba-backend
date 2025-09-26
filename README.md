# API de Productos - NestJS + PostgreSQL + TypeORM

La prueba la desarrollé siguiendo los principios de Clean Architecture, asegurando una separación clara entre capas. Incorporé buenas prácticas como el uso de DTOs para validaciones, un mecanismo centralizado de manejo de excepciones y respuestas unificadas, además de la configuración de variables de entorno para mayor flexibilidad.
Adicionalmente, implementé un pipeline de CI/CD con GitHub Actions y definí la infraestructura con Terraform, lista para su despliegue en AWS.
---

## Tecnologías utilizadas

- **NestJS**
- **TypeORM**
- **PostgreSQL** 
- **Class Validator** 
- **Jest**   
- **Docker** 
- **Terraform**
- **GitHub Actions**


## Instalación y ejecución

### Instalar dependencias

```bash
    cd api/
    npm install
```

### Configuración de variables de entorno

```bash
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=home_power
```

### Levantar PostgreSQL con Docker

```bash
docker-compose up -d
```

### Correr la aplicación en modo desarrollo

```bash
npm run start:dev
```

### Pruebas unitarias

```bash
npm run test
```

## Estructura del proyecto

```bash
src/
 ├── application/casos-uso/productos   # Casos de uso (CRUD)
 ├── domain                            # Entidades y repositorios
 ├── infrastructure                    # ORM e implementación de repositorios
 ├── interfaces                        # Controladores y filtros
 ├── main.ts                           # El punto de entrada
 └── app.module.ts                     # Módulo raíz
```