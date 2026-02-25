# 🚀 API de Productos - Prueba Técnica (NestJS)

Esta es una API RESTful construida con **NestJS** y **TypeORM** para la gestión de productos. El proyecto está completamente dockerizado y utiliza **PostgreSQL** como base de datos.

## Instalación
* **npm install**

## Ejecución
* **npm run start:dev**

## URL de la API
* **http://localhost:3000/api/productos/listar**
* **http://localhost:3000/api/productos/agregar**
* **http://localhost:3000/api/productos/actualizar/:id**
* **http://localhost:3000/api/productos/eliminar/:id**
* **http://localhost:3000/api/productos/consultar/:id**

## Ejecución con Docker
* **docker-compose up --build**

## 🛠 Tecnologías Utilizadas
* **Framework:** NestJS (Node.js 20)
* **Base de Datos:** PostgreSQL 15
* **ORM:** TypeORM
* **Validaciones:** class-validator, class-transformer (DTOs y Pipes)
* **Testing:** Jest (Pruebas unitarias con mocks) **npm run test**
* **Infraestructura:** Docker & Docker Compose 

---

## ⚙️ Configuración y Ejecución Local

El proyecto está configurado para ejecutarse con un solo comando gracias a Docker Compose, lo que garantiza un entorno reproducible sin necesidad de instalar PostgreSQL o Node.js localmente.

### 1. Variables de Entorno
Crea un archivo `.env` en la raíz del proyecto con la siguiente configuración:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=backend-123
DB_NAME=backendproductos
PORT=3000
```

### 1. Despliegue de la API en AWS ECS + RDS

* **Contenedorización y Registro (Amazon ECR):** Se utilizaría el `Dockerfile`  incluido en este proyecto para construir una imagen. Esta imagen se almacenaría en un repositorio privado de **Amazon ECR**.
* **Cómputo (Amazon ECS con Fargate):** Para la ejecución, se crearía un clúster en Amazon ECS utilizando el modelo *Serverless* de **AWS Fargate**. Esto permite ejecutar los contenedores de NestJS delegando la administración de los servidores subyacentes a AWS.
* **Base de Datos (Amazon RDS):** Se desplegaría una instancia de **Amazon RDS para PostgreSQL** (versión 15) ubicada en una **Subred Privada** dentro de la VPC. Por seguridad, garantizando que la base de datos nunca esté expuesta directamente a Internet.
* **Red de Entrega y Seguridad (ALB & Security Groups):** Se configuraría un **Application Load Balancer (ALB)** en una subred pública para recibir el tráfico HTTP/HTTPS y distribuirlo a las tareas de ECS. Mediante *Security Groups*, el ALB es el único que acepta tráfico de Internet; ECS solo acepta tráfico del ALB; y RDS solo acepta conexiones en el puerto 5432 provenientes exclusivamente del grupo de seguridad de ECS.

### 2. Manejo de secretos con AWS Secrets Manager
1. **Almacenamiento:** Se crea un secreto centralizado en **AWS Secrets Manager** (ej. `prod/api-productos/db-credentials`) que contenga un JSON con el host, usuario y contraseña de la base de datos RDS.
2. **Permisos (IAM):** A la tarea de ECS (Fargate) se le asigna un *Task Execution Role* con permisos estrictos de lectura sobre ese secreto específico (`secretsmanager:GetSecretValue`).
3. **Inyección Dinámica:** En la *Task Definition* de ECS, en lugar de declarar el valor de la contraseña directamente, se hace referencia al ARN del secreto. Cuando Fargate inicializa el contenedor, extrae el secreto de forma segura y lo envia como una variable de entorno. NestJS lo lee nativamente a través de `process.env`.

### 3. (Terraform)

A continuación, se presenta un fragmento de Terraform (HCL) que demuestra cómo se aprovisionaría la base de datos PostgreSQL y su grupo de seguridad de manera automatizada:

```hcl
provider "aws" {
  region = "us-east-1"
}

# 1. Grupo de Seguridad para aislar la base de datos
resource "aws_security_group" "rds_sg" {
  name        = "api_productos_rds_sg"
  description = "Permitir trafico a PostgreSQL solo desde la red interna de ECS"
  vpc_id      = var.vpc_id

  ingress {
    from_port       = 5432
    to_port         = 5432
    protocol        = "tcp"
    # En un entorno real, esto apuntaría al ID del Security Group de ECS
    cidr_blocks     = ["10.0.0.0/16"] 
  }

  tags = {
    Name = "RDS PostgreSQL Security Group"
  }
}

# 2. Instancia de base de datos relacional (RDS)
resource "aws_db_instance" "postgres_db" {
  identifier             = "api-productos-db"
  engine                 = "postgres"
  engine_version         = "15.4"               
  instance_class         = "db.t3.micro"        
  allocated_storage      = 20
  db_name                = "backendproductos"   
  username               = "postgres"
  password               = var.db_password      # Se inyecta de forma segura en el pipeline
  
  vpc_security_group_ids = [aws_security_group.rds_sg.id]
  
  skip_final_snapshot    = true                 # Evita retener backups al destruir (entorno de pruebas)
  publicly_accessible    = false                # Regla estricta: No exponer a Internet

  tags = {
    Environment = "Production"
    Project     = "API Productos"
  }
}

# Variables requeridas para el módulo
variable "vpc_id" {
  description = "ID de la VPC donde vivira la BD"
  type        = string
}

variable "db_password" {
  description = "Contraseña de la base de datos PostgreSQL"
  type        = string
  sensitive   = true
}