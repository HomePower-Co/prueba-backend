provider "aws" {
  region = "us-east-1"
}

resource "aws_security_group" "rds_sg" {
  name        = "api_productos_rds_sg"
  description = "Permitir trafico a PostgreSQL solo desde ECS"
  vpc_id      = var.vpc_id

  ingress {
    from_port       = 5432
    to_port         = 5432
    protocol        = "tcp"
    cidr_blocks     = ["10.0.0.0/16"] 
  }
}

resource "aws_db_instance" "postgres_db" {
  identifier             = "api-productos-db"
  engine                 = "postgres"
  engine_version         = "15.4"               
  instance_class         = "db.t3.micro"        
  allocated_storage      = 20
  db_name                = "backendproductos"   
  username               = "postgres"
  password               = var.db_password
  
  vpc_security_group_ids = [aws_security_group.rds_sg.id]
  skip_final_snapshot    = true                 
  publicly_accessible    = false
}

variable "vpc_id" { type = string }
variable "db_password" { type = string, sensitive = true }