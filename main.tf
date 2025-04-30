provider "aws" {
  region = "us-east-1"
}

# VPC y Subredes (asumiendo que ya existen)
data "aws_vpc" "main" {
  id = var.vpc_id
}

data "aws_subnets" "private" {
  filter {
    name   = "vpc-id"
    values = [data.aws_vpc.main.id]
  }
  tags = {
    Tier = "Private"
  }
}

# Security Group para RDS
resource "aws_security_group" "rds" {
  name        = "productos-rds-sg"
  description = "Security group for RDS instance"
  vpc_id      = data.aws_vpc.main.id

  ingress {
    from_port       = 5432
    to_port         = 5432
    protocol        = "tcp"
    security_groups = [var.ecs_security_group_id]
  }
}

# Security Group para ECS
resource "aws_security_group" "ecs" {
  name        = "productos-ecs-sg"
  description = "Security group for ECS service"
  vpc_id      = data.aws_vpc.main.id

  ingress {
    from_port   = 4000
    to_port     = 4000
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

# Subnet Group para RDS
resource "aws_db_subnet_group" "productos" {
  name       = "productos-subnet-group"
  subnet_ids = data.aws_subnets.private.ids
}

# Instancia RDS
resource "aws_db_instance" "productos" {
  identifier           = "productos-db"
  engine              = "postgres"
  engine_version      = "13.7"
  instance_class      = "db.t3.micro"
  allocated_storage   = 20
  storage_type        = "gp2"
  multi_az           = true
  
  db_name             = "productos"
  username           = "admin"
  password           = var.db_password

  vpc_security_group_ids = [aws_security_group.rds.id]
  db_subnet_group_name   = aws_db_subnet_group.productos.name

  backup_retention_period = 7
  backup_window          = "03:00-04:00"
  maintenance_window     = "Mon:04:00-Mon:05:00"

  skip_final_snapshot    = true

  tags = {
    Environment = "production"
    Project     = "productos-api"
  }
}

# Application Load Balancer
resource "aws_lb" "productos" {
  name               = "productos-alb"
  internal           = false
  load_balancer_type = "application"
  security_groups    = [aws_security_group.ecs.id]
  subnets           = data.aws_subnets.private.ids

  tags = {
    Environment = "production"
    Project     = "productos-api"
  }
}

# ALB Listener
resource "aws_lb_listener" "productos" {
  load_balancer_arn = aws_lb.productos.arn
  port              = "80"
  protocol          = "HTTP"

  default_action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.productos.arn
  }
}

# Target Group
resource "aws_lb_target_group" "productos" {
  name        = "productos-tg"
  port        = 4000
  protocol    = "HTTP"
  vpc_id      = data.aws_vpc.main.id
  target_type = "ip"

  health_check {
    enabled             = true
    healthy_threshold   = 2
    interval            = 30
    matcher            = "200"
    path               = "/api/health"
    port               = "traffic-port"
    protocol           = "HTTP"
    timeout            = 5
    unhealthy_threshold = 3
  }
}

# Variables
variable "vpc_id" {
  description = "ID of the VPC"
  type        = string
}

variable "ecs_security_group_id" {
  description = "Security Group ID of the ECS service"
  type        = string
}

variable "db_password" {
  description = "Password for the RDS instance"
  type        = string
  sensitive   = true
}

# Outputs
output "rds_endpoint" {
  value = aws_db_instance.productos.endpoint
}

output "rds_port" {
  value = aws_db_instance.productos.port
}

output "alb_dns_name" {
  value = aws_lb.productos.dns_name
} 