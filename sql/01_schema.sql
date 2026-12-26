-- Execute UMA vez com o usuário administrador do MySQL, dentro do banco do projeto.
-- Só cria o que não existe; não apaga nada.

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  senha_hash VARCHAR(100) NOT NULL,
  role ENUM('master','aluno') NOT NULL DEFAULT 'aluno',
  ativo TINYINT(1) NOT NULL DEFAULT 1,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Guardamos apenas o hash do token; o token fica só no cookie
CREATE TABLE IF NOT EXISTS sessoes (
  token_hash CHAR(64) PRIMARY KEY,
  usuario_id INT NOT NULL,
  expira_em BIGINT NOT NULL,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS materias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(80) NOT NULL UNIQUE,
  nome VARCHAR(100) NOT NULL,
  icone VARCHAR(16) NOT NULL DEFAULT '📘'
);

CREATE TABLE IF NOT EXISTS categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  materia_id INT NOT NULL,
  nome VARCHAR(120) NOT NULL,
  UNIQUE (materia_id, nome),
  FOREIGN KEY (materia_id) REFERENCES materias(id)
);

CREATE TABLE IF NOT EXISTS topicos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  materia_id INT NOT NULL,
  categoria_id INT NULL,
  slug VARCHAR(80) NOT NULL,
  titulo VARCHAR(160) NOT NULL,
  resumo TEXT NOT NULL,
  conteudo MEDIUMTEXT NULL,            -- JSON das abas Resumo e Macetes
  UNIQUE (materia_id, slug),
  FOREIGN KEY (materia_id) REFERENCES materias(id),
  FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);

-- Status e bloco de notas de cada usuário em cada tópico
CREATE TABLE IF NOT EXISTS progresso (
  usuario_id INT NOT NULL,
  topico_id INT NOT NULL,
  status ENUM('pendente','revisar','concluido') NOT NULL DEFAULT 'pendente',
  nota TEXT NULL,
  PRIMARY KEY (usuario_id, topico_id),
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
  FOREIGN KEY (topico_id) REFERENCES topicos(id)
);

-- Prints e esquemas (privados de quem enviou)
CREATE TABLE IF NOT EXISTS prints (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  topico_id INT NOT NULL,
  nome VARCHAR(160) NOT NULL,
  mime VARCHAR(30) NOT NULL,
  dados MEDIUMBLOB NOT NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
  FOREIGN KEY (topico_id) REFERENCES topicos(id)
);

CREATE TABLE IF NOT EXISTS videoaulas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  topico_id INT NOT NULL,
  titulo VARCHAR(160) NOT NULL,
  url_video VARCHAR(500) NOT NULL,
  criado_por INT NOT NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (topico_id) REFERENCES topicos(id),
  FOREIGN KEY (criado_por) REFERENCES usuarios(id)
);

CREATE TABLE IF NOT EXISTS configuracoes (
  chave VARCHAR(50) PRIMARY KEY,
  valor VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS auditoria (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  acao VARCHAR(50) NOT NULL,
  detalhe VARCHAR(500) NOT NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);
