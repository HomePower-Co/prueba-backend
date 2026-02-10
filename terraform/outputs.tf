output "db_endpoint" {
  description = "RDS endpoint address"
  value       = aws_db_instance.postgres.address
}

output "db_port" {
  description = "RDS endpoint port"
  value       = aws_db_instance.postgres.port
}

output "db_identifier" {
  description = "RDS instance identifier"
  value       = aws_db_instance.postgres.identifier
}
