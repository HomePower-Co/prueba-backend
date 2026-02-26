# Despliegue en AWS: ECS + RDS

## Arquitectura propuesta

- Aplicacion NestJS empaquetada como imagen Docker y desplegada en `ECS Fargate`.
- Base de datos PostgreSQL en `Amazon RDS` (Multi-AZ recomendado para produccion).
- `Application Load Balancer` para exponer la API.
- `AWS Secrets Manager` para almacenar `DATABASE_URL`, usuario y password.
- `CloudWatch Logs` para logs de contenedores y monitoreo operativo.

```mermaid
flowchart LR
  Client[Cliente] --> ALB[ApplicationLoadBalancer]
  ALB --> ECS[ECSFargateService]
  ECS --> RDS[AmazonRDSPostgreSQL]
  ECS --> Secrets[AWSSecretsManager]
  ECS --> Logs[CloudWatchLogs]
```

## Flujo de despliegue

1. Construir imagen Docker de la API.
2. Publicar imagen en `Amazon ECR`.
3. Actualizar task definition de ECS con la nueva imagen.
4. Ejecutar despliegue rolling update en ECS.
5. Validar health checks en ALB y logs en CloudWatch.

## Manejo de secretos con AWS Secrets Manager

- Crear secretos separados para:
  - Credenciales DB (`username`, `password`).
  - Cadena de conexion (`DATABASE_URL`) o componentes de conexion.
- Configurar IAM Task Role para que solo el servicio ECS pueda leer esos secretos.
- Inyectar secretos en variables de entorno del contenedor via task definition.
- Rotacion de secretos:
  - Habilitar rotacion automatica para credenciales de RDS cuando aplique.
  - Actualizar task definition y hacer redeploy para tomar nuevos secretos.

## Buenas practicas recomendadas

- Activar backups automaticos en RDS y retention de snapshots.
- Activar TLS entre API y RDS.
- Limitar Security Groups (solo ECS -> RDS en puerto 5432).
- Definir alarms de CloudWatch para CPU, memoria, errores 5xx y latencia.
