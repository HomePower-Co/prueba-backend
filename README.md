# 📝 Prueba Técnica - Solución Backend Semi-Senior

## 🚀 Descripción del Proyecto

API desarrollada en **NestJS** para la gestión de productos, con persistencia en **PostgreSQL** usando **TypeORM**. Incluye CRUD completo, validaciones, manejo de excepciones, paginación, documentación Swagger, pruebas unitarias y Github action para realizar pruebas luego de hacer push o pull request.

## 🛠️ Tecnologías Usadas

- **NestJS** (Framework principal)
- **TypeORM** (ORM para PostgreSQL)
- **PostgreSQL** (Base de datos)
- **Jest** (Pruebas unitarias)
- **Swagger** (Documentación automática)
- **Docker & Docker Compose** (Contenedores y orquestación)
- **GitHub Actions** (CI/CD)

## � Seguridad y Buenas Prácticas

- Validaciones estrictas en DTOs usando `class-validator` y `class-transformer`.
- Manejo centralizado de excepciones con respuestas claras y códigos HTTP adecuados.
- Uso de variables de entorno (`.env`) para credenciales y configuración sensible.
- Control de errores en base de datos (únicos, nulos, tipos, etc).
- Documentación Swagger para todos los endpoints y DTOs.

## 🧪 Pruebas Unitarias

- Pruebas unitarias completas para `ProductsService` y `ProductsController` usando Jest.
- Se cubren casos exitosos, errores de negocio, validaciones y tipos de datos erróneos.

## 🐳 Cómo correr el proyecto

1. Clona el repositorio y copia `.env.example` a `.env` ajustando tus variables.
2. Instala dependencias:

```bash
yarn install
```

3. Ejecuta en desarrollo:

```bash
yarn start:dev
```

4. Ejecuta con Docker:

```bash
docker-compose up --build
```

5. Accede a la API en `http://localhost:3000` y a la documentación Swagger en `http://localhost:3000/api` (según configuración en variables de entorno)

### Otros comandos útiles

- Ejecutar pruebas unitarias:
  ```bash
  yarn test
  ```
- Ejecutar pruebas e2e:
  ```bash
  yarn test:e2e
  ```
- Ejecutar lint:
  ```bash
  yarn lint
  ```

## 🧑‍💻 Endpoints principales

- `POST /products` - Crear producto
- `GET /products` - Listar productos (paginado, filtrado)
- `GET /products/:id` - Obtener producto por ID
- `PUT /products/:id` - Actualizar producto
- `DELETE /products/:id` - Eliminar producto

## 📝 Respuestas AWS

### ¿Cómo desplegar la API en AWS ECS + RDS?

1. **Construir imagen Docker** y subirla a **Amazon ECR**.
2. Crear un **Cluster ECS** y una **Task Definition** usando la imagen.
3. Configurar un **Service** en ECS para mantener el contenedor corriendo.
4. Crear una instancia de **Amazon RDS PostgreSQL** y configurar las variables de entorno en ECS para conectarse.
5. Usar **Security Groups** para permitir solo el tráfico necesario.

### ¿Cómo manejar secretos con AWS Secrets Manager?

- Guardar credenciales de la base de datos y otros secretos en **AWS Secrets Manager**.
- Configurar ECS para obtener los secretos y exponerlos como variables de entorno.
- Usar el SDK de AWS o la integración nativa de ECS para inyectar los secretos al contenedor.

### Ejemplo Terraform para crear RDS PostgreSQL

```hcl
resource "aws_db_instance" "products" {
  allocated_storage    = 20
  engine               = "postgres"
  engine_version       = "14.5"
  instance_class       = "db.t3.micro"
  name                 = "productsdb"
  username             = var.db_username
  password             = var.db_password
  parameter_group_name = "default.postgres14"
  skip_final_snapshot  = true
  publicly_accessible  = false
}
```

## ⚙️ CI/CD con GitHub Actions

- Workflow configurado en `.github/workflows/ci-cd.yml` para ejecutar pruebas en cada push/PR.
- Puede extenderse para despliegue automático en AWS usando Terraform y credenciales seguras.

## 📚 Comentarios y decisiones técnicas

- Se priorizó la claridad en validaciones y manejo de errores.
- El CRUD usa QueryBuilder para mayor control sobre las consultas.
- Las pruebas cubren tanto lógica de negocio como errores comunes.
- El proyecto es fácilmente extensible para nuevas entidades y módulos.

---
