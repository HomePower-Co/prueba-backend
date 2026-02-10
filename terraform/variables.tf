variable "aws_region" {
  description = "AWS region to deploy resources"
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Project prefix for resource names"
  type        = string
  default     = "nestjs-products"
}

variable "db_name" {
  description = "Database name"
  type        = string
  default     = "productosdb"
}

variable "db_username" {
  description = "Database username"
  type        = string
  default     = "postgres"
}

variable "db_password" {
  description = "Database password (sensitive)"
  type        = string
  sensitive   = true
}

variable "db_instance_class" {
  description = "RDS instance class"
  type        = string
  default     = "db.t3.micro"
}

variable "db_allocated_storage" {
  description = "Allocated storage (GB)"
  type        = number
  default     = 20
}

variable "db_engine_version" {
  description = "Postgres engine version"
  type        = string
  default     = "15.3"
}

variable "publicly_accessible" {
  description = "Whether the DB should be publicly accessible (not recommended for production)"
  type        = bool
  default     = false
}

variable "allowed_cidr" {
  description = "CIDR allowed to access the DB (for demo only)"
  type        = string
  default     = "0.0.0.0/0"
}

variable "vpc_id" {
  description = "Optional VPC ID to place the DB in"
  type        = string
  default     = ""
}
