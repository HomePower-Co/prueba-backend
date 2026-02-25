# Despliegue en AWS ECS + RDS

## Desplegar la API en AWS ECS

1. **Construir la imagen Docker**
   - Crear un `Dockerfile` para la API NestJS.
   - Construir la imagen: `docker build -t productos-api .`
   - Subir la imagen a Amazon ECR.

2. **Configurar ECS**
   - Crear un clúster ECS (Fargate recomendado).
   - Definir una tarea ECS usando la imagen de ECR.
   - Configurar variables de entorno para la conexión a RDS.
   - Crear un servicio ECS para mantener la API disponible.

## Configurar RDS (PostgreSQL)

- Crear una instancia RDS PostgreSQL.
- Configurar el grupo de seguridad para permitir conexiones desde ECS.
- Obtener el endpoint, usuario y contraseña para la API.

## Manejo de secretos con AWS Secrets Manager

- Guardar credenciales de la base de datos en Secrets Manager.
- Dar permisos a la tarea ECS para leer el secreto.
- Usar el SDK de AWS o la integración de ECS para cargar los secretos como variables de entorno.

## Ejemplo de Terraform para RDS

```hcl
resource "aws_db_instance" "productos" {
  allocated_storage    = 20
  engine               = "postgres"
  engine_version       = "15.3"
  instance_class       = "db.t3.micro"
  name                 = "productos_db"
  username             = "postgres"
  password             = "postgres"
  parameter_group_name = "default.postgres15"
  skip_final_snapshot  = true
}
```

## Notas

- Para producción, usar Secrets Manager y no variables de entorno directas.
- Configurar backups, multi-AZ y grupos de seguridad según necesidades.
- Revisar costos y límites de AWS.
