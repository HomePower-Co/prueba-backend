resource "aws_secretsmanager_secret" "db" {
  name = "app/db"
}

resource "aws_secretsmanager_secret_version" "db_creds" {
  secret_id     = aws_secretsmanager_secret.db.id
  secret_string = jsonencode({
    DB_HOST = aws_db_instance.postgres.address
    DB_PORT = aws_db_instance.postgres.port
    DB_NAME = var.db_name
    DB_USER = var.db_user
    DB_PASS = var.db_password
  })
}
