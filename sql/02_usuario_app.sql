-- Execute com o administrador. TROQUE A SENHA antes.
-- A aplicação recebe só leitura e escrita de linhas: sem DROP, ALTER ou CREATE.
-- Se o banco tiver outro nome (no Railway costuma ser "railway"), troque "educamais".
CREATE USER IF NOT EXISTS 'educamais_app'@'%' IDENTIFIED BY 'TROQUE_ESTA_SENHA';
GRANT SELECT, INSERT, UPDATE, DELETE ON educamais.* TO 'educamais_app'@'%';
