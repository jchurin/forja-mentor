-- Login con email y contraseña: reemplaza a los enlaces mágicos (Railway no permite SMTP).
ALTER TABLE users ADD COLUMN password_hash TEXT;
DROP TABLE IF EXISTS magic_links;
DROP TABLE IF EXISTS dev_mail;
