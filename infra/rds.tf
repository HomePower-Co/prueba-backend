terraform {
  required_version = ">= 1.5.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = ">= 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

variable "aws_region" {
  type        = string
  description = "AWS region"
  default     = "us-east-1"
}

variable "vpc_id" {
  type        = string
  description = "VPC where RDS will be deployed"
}

variable "private_subnet_ids" {
  type        = list(string)
  description = "Private subnet IDs for RDS"
}

variable "db_name" {
  type        = string
  description = "Database name"
  default     = "prueba_backend"
}

variable "db_instance_class" {
  type        = string
  description = "RDS instance size"
  default     = "db.t3.micro"
}


# SG for ECS service (client)
resource "aws_security_group" "ecs_service_sg" {
  name        = "prueba-backend-ecs-sg"
  description = "Security group for ECS service"
  vpc_id      = var.vpc_id
}

# SG for RDS
resource "aws_security_group" "rds_sg" {
  name        = "prueba-backend-rds-sg"
  description = "Allow PostgreSQL access only from ECS"
  vpc_id      = var.vpc_id

  ingress {
    description     = "Postgres from ECS only"
    from_port       = 5432
    to_port         = 5432
    protocol        = "tcp"
    security_groups = [aws_security_group.ecs_service_sg.id]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}


resource "aws_db_subnet_group" "rds_subnet_group" {
  name       = "prueba-backend-rds-subnet-group"
  subnet_ids = var.private_subnet_ids
}

resource "aws_db_instance" "postgres" {
  identifier             = "prueba-backend-postgres"
  engine                 = "postgres"
  engine_version         = "16.3"
  instance_class         = var.db_instance_class
  allocated_storage      = 20
  storage_type           = "gp3"

  db_name  = var.db_name
  username = "postgres"

  manage_master_user_password = true

  db_subnet_group_name   = aws_db_subnet_group.rds_subnet_group.name
  vpc_security_group_ids = [aws_security_group.rds_sg.id]

  publicly_accessible = false
  multi_az            = false

  storage_encrypted        = true
  backup_retention_period  = 7
  deletion_protection      = false
  skip_final_snapshot      = true

  depends_on = [aws_db_subnet_group.rds_subnet_group]
}

output "db_endpoint" {
  description = "Postgres endpoint"
  value       = aws_db_instance.postgres.endpoint
}

output "db_name" {
  value = aws_db_instance.postgres.db_name
}

output "db_secret_arn" {
  description = "Secrets Manager ARN with DB credentials"
  value       = aws_db_instance.postgres.master_user_secret[0].secret_arn
}