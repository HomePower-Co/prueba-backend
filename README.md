# API de Productos

Esta es una API RESTful para la gestión de productos construida con NestJS.

## Video Tutorial

Para una explicación paso a paso sobre cómo ejecutar y cómo funciona este proyecto, consulta el siguiente video tutorial:

[![Tutorial del Proyecto](https://img.youtube.com/vi/wtFQjf1WP3I/0.jpg)](https://www.youtube.com/watch?v=wtFQjf1WP3I)

## Requisitos Previos

- Node.js (v18 o superior)
- npm o yarn
- PostgreSQL

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
Crear un archivo `.env` en la raíz del proyecto con las siguientes variables:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=tu_usuario
DB_PASSWORD=tu_contraseña
DB_DATABASE=nombre_base_datos
```

## Ejecución

1. Iniciar en modo desarrollo:
```bash
npm run start:dev
```

2. Iniciar en modo producción:
```bash
npm run build
npm run start:prod
```

La API estará disponible en: `http://localhost:4000/api`

## Frontend

Este proyecto también incluye una interfaz de usuario desarrollada con React y Vite, ubicada en la carpeta `frontend`.

### Instalación del Frontend

1. Navegar a la carpeta de frontend:
```bash
cd frontend
```

2. Instalar dependencias:
```bash
npm install
```

### Ejecución del Frontend

Para iniciar el frontend en modo desarrollo:
```bash
npm run dev
```

La aplicación frontend estará disponible en: `http://localhost:5173`

Para construir la aplicación para producción:
```bash
npm run build
```

Para previsualizar la versión de producción:
```bash
npm run preview
```

## Ejecución con Docker

Este proyecto también se puede ejecutar usando Docker:

1. Asegúrate de tener Docker y Docker Compose instalados en tu sistema.

2. Ejecuta el siguiente comando en la raíz del proyecto:
```bash
docker-compose up
```

Esto iniciará:
- El backend (API) en: http://127.0.0.1:4000/api
- El frontend en: http://127.0.0.1:5173
- La base de datos PostgreSQL en el puerto 5433

Para detener los servicios:
```bash
docker-compose down
```

## Documentación de la API

### Swagger UI
La documentación de la API está disponible a través de Swagger UI en:
```
http://localhost:4000/api/docs
http://127.0.0.1:4000/api/docs
```

### Endpoints

#### 1. Crear Producto
- **Método**: POST
- **Ruta**: `/products`
- **Body**:
```json
{
  "name": "Nombre del Producto",
  "price": 100,
  "stock": 10
}
```
- **Ejemplo con cURL**:
```bash
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Producto Nuevo",
    "price": 100,
    "stock": 10
  }'
```

#### 2. Obtener Todos los Productos
- **Método**: GET
- **Ruta**: `/products`
- **Query Params**:
  - page (opcional, default: 1)
  - pageSize (opcional, default: 10)
- **Ejemplo con cURL**:
```bash
curl http://localhost:4000/products?page=1&pageSize=10
```

#### 3. Obtener Producto por ID
- **Método**: GET
- **Ruta**: `/products/:id`
- **Ejemplo con cURL**:
```bash
curl http://localhost:4000/products/550e8400-e29b-41d4-a716-446655440000
```

#### 4. Actualizar Producto
- **Método**: PUT
- **Ruta**: `/products/:id`
- **Body**:
```json
{
  "name": "Nombre Actualizado",
  "price": 150,
  "stock": 20
}
```
- **Ejemplo con cURL**:
```bash
curl -X PUT http://localhost:4000/products/550e8400-e29b-41d4-a716-446655440000 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Producto Actualizado",
    "price": 150,
    "stock": 20
  }'
```

#### 5. Eliminar Producto
- **Método**: DELETE
- **Ruta**: `/products/:id`
- **Ejemplo con cURL**:
```bash
curl -X DELETE http://localhost:4000/products/550e8400-e29b-41d4-a716-446655440000
```

### Colección de Postman

También puedes importar la siguiente colección de Postman para probar la API:

```json
{
  "info": {
    "name": "API de Productos",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Crear Producto",
      "request": {
        "method": "POST",
        "url": "http://localhost:4000/api/products",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"name\": \"Producto Nuevo\",\n  \"price\": 100,\n  \"stock\": 10\n}"
        }
      }
    },
    {
      "name": "Obtener Productos",
      "request": {
        "method": "GET",
        "url": "http://localhost:4000/api/products",
        "query": [
          {
            "key": "page",
            "value": "1"
          },
          {
            "key": "pageSize",
            "value": "10"
          }
        ]
      }
    },
    {
      "name": "Obtener Producto por ID",
      "request": {
        "method": "GET",
        "url": "http://localhost:4000/api/products/550e8400-e29b-41d4-a716-446655440000"
      }
    },
    {
      "name": "Actualizar Producto",
      "request": {
        "method": "PUT",
        "url": "http://localhost:4000/api/products/550e8400-e29b-41d4-a716-446655440000",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"name\": \"Producto Actualizado\",\n  \"price\": 150,\n  \"stock\": 20\n}"
        }
      }
    },
    {
      "name": "Eliminar Producto",
      "request": {
        "method": "DELETE",
        "url": "http://localhost:4000/api/products/550e8400-e29b-41d4-a716-446655440000"
      }
    }
  ]
}
```

## Respuestas de la API

Todas las respuestas siguen el siguiente formato:

```json
{
  "statusCode": 200,
  "success": true,
  "data": {},
  "message": "Mensaje de respuesta"
}
```

### Códigos de Estado

- `200`: Operación exitosa
- `201`: Recurso creado exitosamente
- `400`: Error de validación o solicitud incorrecta
- `404`: Recurso no encontrado
- `500`: Error interno del servidor

## Pruebas

Para ejecutar las pruebas unitarias:
```bash
npm run test
```

Para ejecutar las pruebas con cobertura:
```bash
npm run test:cov
```

## Despliegue en AWS

### Arquitectura en AWS ECS + RDS

La arquitectura propuesta para el despliegue en AWS consta de los siguientes componentes:

1. **Amazon ECS (Elastic Container Service)**:
   - Cluster de ECS con Fargate para ejecutar los contenedores
   - Task Definition que especifica los recursos y configuración del contenedor
   - Service que mantiene el número deseado de instancias ejecutándose
   - Application Load Balancer para distribuir el tráfico

2. **Amazon RDS (PostgreSQL)**:
   - Instancia de base de datos en una subred privada
   - Multi-AZ para alta disponibilidad
   - Backup automático configurado

3. **Networking**:
   - VPC con subredes públicas y privadas
   - NAT Gateway para acceso a internet desde subredes privadas
   - Security Groups para controlar el acceso

### Gestión de Secretos con AWS Secrets Manager

Los secretos de la aplicación (credenciales de base de datos, API keys, etc.) se manejan de la siguiente manera:

1. **Almacenamiento de Secretos**:
   ```json
   {
     "DB_HOST": "mi-db.xxxxx.region.rds.amazonaws.com",
     "DB_PORT": "5432",
     "DB_USERNAME": "admin",
     "DB_PASSWORD": "mi-password-seguro",
     "DB_DATABASE": "productos_db"
   }
   ```

2. **Acceso desde ECS**:
   - La Task Definition de ECS se configura con los permisos IAM necesarios
   - Los secretos se inyectan como variables de entorno en el contenedor
   - Rotación automática de credenciales configurada

### Terraform para Infraestructura

El archivo `main.tf` en la raíz del proyecto contiene la configuración de Terraform para crear:
- Instancia RDS PostgreSQL
- Security Groups
- Application Load Balancer
- Target Groups
- Networking necesario

Para aplicar esta configuración:

1. Inicializar Terraform:
```bash
terraform init
```

2. Revisar los cambios:
```bash
terraform plan -var="vpc_id=vpc-xxxxx" -var="ecs_security_group_id=sg-xxxxx" -var="db_password=mi-password"
```

3. Aplicar la configuración:
```bash
terraform apply -var="vpc_id=vpc-xxxxx" -var="ecs_security_group_id=sg-xxxxx" -var="db_password=mi-password"
```
