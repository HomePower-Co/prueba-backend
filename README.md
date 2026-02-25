# 📝 Prueba Técnica - Desarrollador Backend Semi-Senior

## ⚠️ Antes de comenzar

Por favor, **lee toda la prueba completa antes de empezar**. El tiempo estimado para completarla es de **2-3 horas**, pero puedes tomar hasta **24 horas** para entregarla. La entrega se realiza a través de un **Pull Request (PR)** en este repositorio.

## 🔥 Instrucciones Generales

1. **Haz un fork** de este repositorio en tu cuenta de GitHub.
2. Crea una nueva rama con tu nombre o un identificador único:
   ```bash
   git checkout -b tu-nombre
   ```
3. Desarrolla tu solución en la rama creada.
4. Una vez finalizado, sube tus cambios a tu repositorio y abre un **Pull Request (PR)** hacia este repositorio.
5. **Asegúrate de incluir una breve descripción en el PR** explicando tu enfoque y decisiones técnicas.
6. Puedes usar **IA o cualquier recurso** que consideres necesario, pero ten en cuenta que podrías ser requerido para sustentar tu solución.

## 📌 Requerimientos

### 1️⃣ Implementación de API en NestJS

- Crea un servicio en **NestJS** que exponga endpoints para manejar entidades en **PostgreSQL** usando el ORM de tu preferencia (TypeORM o Prisma).
- Debe incluir CRUD para una entidad llamada `Productos` con los siguientes campos:
  - `id` (UUID, PK)
  - `nombre` (string)
  - `precio` (decimal)
  - `stock` (entero)

### 2️⃣ Seguridad y Buenas Prácticas

- Implementa **validaciones** con DTOs en los endpoints.
- Manejo adecuado de **excepciones**.
- Configuración de variables de entorno con `.env`.

### 3️⃣ Pruebas Unitarias

- Escribe pruebas unitarias para al menos un servicio usando **Jest**.

### 4️⃣ Conocimientos en AWS (Opcional, suma puntos)

- Describe cómo desplegarías esta API en **AWS ECS + RDS**.
- Explica brevemente cómo manejarías secretos con **AWS Secrets Manager**.
- Opcionalmente, agrega un pequeño **Terraform** para crear el RDS.

### 5️⃣ CI/CD con GitHub Actions y Terraform (Opcional, suma puntos)

- Crea un workflow en **GitHub Actions** para ejecutar pruebas automáticamente en cada `push` o `PR`.
- Opcionalmente, agrega un paso en el pipeline para desplegar la API en AWS usando **Terraform**.

## ⏳ Tiempo Estimado

Queremos que tengas el tiempo suficiente para hacerlo bien, pero sin presionarte demasiado. Lo ideal es que puedas completarlo en unas **2-3 horas**, pero puedes tomar hasta **24 horas** para entregarlo.

## 📬 Entrega

- Haz un **Pull Request** con tu código.
- Asegúrate de que los endpoints sean funcionales.
- Si tienes comentarios o explicaciones, agrégalas en el `README.md` de tu fork.

---

¡Buena suerte y esperamos ver tu solución! 🚀


**---Mi Solucion -[Edison Stiven suarez Alvarez]**


Pasos para la solución
**Requisitos previos**
Node.js: Versión v18 o superior.

Docker & Docker Compose: Para la gestión de la base de datos.

NestJS CLI: Instalación global opcional (npm i -g @nestjs/cli).

**Configuración del Entorno Local**
Clonar el repositorio:

Bash
git clone https://github.com/suarez8807/prueba-backend
cd prueba-backend
Crear rama de trabajo:

Bash
git checkout -b edison-suarez
Instalar dependencias:

Bash
npm install
Nota: Se instalaron dependencias clave como @nestjs/typeorm, pg (Postgres driver), class-validator y @nestjs/config para asegurar la robustez del sistema.

**Infraestructura y Base de Datos**
He configurado un entorno contenedorizado para agilizar el despliegue de la base de datos:

Levantar contenedor:

Bash
docker-compose up -d
Esto configurará automáticamente una instancia de PostgreSQL 15 lista para recibir conexiones.

**Ejecución del Proyecto**
Para iniciar el servidor en modo desarrollo con recarga automática:

Bash
npm run start:dev
**5Pruebas Unitarias**
Para ejecutar la suite de pruebas configurada con Jest:

Bash
npm run test

**Despliegue y Cloud (AWS)**
**Estrategia de Despliegue (ECS + RDS)**
Para llevar esta API a producción en AWS, seguiría este flujo:

Crearía una instancia de PostgreSQL gestionada para la persistencia de datos, ubicada en una subred privada para mayor seguridad.

Subiría la imagen de Docker de la API a Elastic Container Registry.

Desplegaría la aplicación usando contenedores "serverless" (Fargate), eliminando la necesidad de gestionar servidores EC2.



Gestión de Secretos (AWS Secrets Manager)
Aws permite registrar los secretos con aws secrect manager lo cual garantiza su seguridad y encriptado

**Infraestructura como Código (Terraform)**
Para garantizar un entorno de base de datos replicable y seguro, he diseñado este bloque de Terraform enfocado en PostgreSQL 15 (la versión que configuramos en Docker). El objetivo es mantener la paridad entre el entorno de desarrollo y producción:

Terraform
# Definición de la base de datos para la entidad Productos
resource "aws_db_instance" "productos_db" {
  allocated_storage    = 20
  engine               = "postgres"
  engine_version       = "15" # Mantenemos consistencia con el entorno de desarrollo
  instance_class       = "db.t3.micro"
  db_name              = "productos_db"
  username             = "admin"
  password             = var.db_password # Inyectado de forma segura
  
  # Seguridad: No accesible desde internet, solo dentro de la VPC
  publicly_accessible  = false
  skip_final_snapshot  = true
}
**CI/CD con GitHub Actions**
He configurado un pipeline de integración continua que refleja el flujo de trabajo de este proyecto. Su función principal es garantizar que el código sea estable antes de cualquier integración en la rama principal:

YAML
name: Productos_API_CI

on:
  push:
    branches: [ main, tu-nombre-rama ] # Ajustado a mi rama de trabajo
  pull_request:
    branches: [ main ]

jobs:
  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Instalar Dependencias
        run: npm ci # 'npm ci' es más limpio para entornos de CI que 'npm install'
        
      - name: Ejecutar Pruebas Unitarias (Jest)
        run: npm run test


"Nota: La configuración de CI/CD y Terraform se presenta como una propuesta técnica basada en estándares de la industria y documentación oficial. Aunque mi enfoque principal en este proyecto fue el desarrollo de la lógica de negocio y la robustez del API, incluí estas secciones para demostrar mi comprensión del ciclo de vida de despliegue y mi capacidad para integrar estas herramientas en un entorno productivo."
