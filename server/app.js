const path = require("path");
const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const auth = require("./auth");

const app = express();
const producao = process.env.NODE_ENV === "production";
/* Origens aceitas: APP_ORIGIN e o domínio público que o próprio Railway informa.
   new URL().origin tira barra final, caminho, "#/..." e espaços. */
const paraOrigem = (valor) => { try { return new URL(valor.trim().replace(/^["']|["']$/g, "")).origin; } catch { return null; } };
const dominio = process.env.RAILWAY_PUBLIC_DOMAIN;
const origens = [process.env.APP_ORIGIN, dominio && `https://${dominio}`].filter(Boolean).map(paraOrigem).filter(Boolean);
if (!origens.length) origens.push("http://localhost:3000");
app.set("trust proxy", Number(process.env.TRUST_PROXY || 0));

/* Cabeçalhos de segurança e política de conteúdo (CSP) */
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:"],
      frameSrc: ["https://www.youtube-nocookie.com", "https://player.vimeo.com", "https://drive.google.com"],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: producao ? [] : null
    }
  },
  referrerPolicy: { policy: "strict-origin-when-cross-origin" } // o YouTube exige
}));

/* Só os arquivos de public/ ficam acessíveis */
app.use(express.static(path.join(__dirname, "..", "public")));

/* CORS restrito: não liberamos outras origens, e escritas vindas de fora são recusadas */
app.use("/api", (req, res, next) => {
  res.set("Cache-Control", "no-store");
  if (!["GET", "HEAD"].includes(req.method) && !origens.includes(req.get("origin"))) {
    console.warn(`Origem recusada: ${req.get("origin")} (aceitas: ${origens.join(", ")})`);
    return res.status(403).json({ erro: "Origem não permitida." });
  }
  next();
});

/* Limite para escritas */
app.use("/api", rateLimit({
  windowMs: 60 * 1000, limit: 120,
  skip: (req) => ["GET", "HEAD"].includes(req.method),
  message: { erro: "Muitas requisições. Aguarde um momento." }
}));

app.use("/api", express.json({ limit: "30kb" }));
app.use("/api", require("./rotas/auth"));               // cadastro, login, logout, eu
app.use("/api/admin", auth.exigirAuth, auth.exigirMaster, require("./rotas/admin"));
app.use("/api", auth.exigirAuth, require("./rotas/conteudo"));
app.use("/api", auth.exigirAuth, require("./rotas/estrutura"));  // cada rota exige master
app.use("/api", (req, res) => res.status(404).json({ erro: "Rota não encontrada." }));

/* Erros: nunca devolvemos detalhes internos ao navegador */
app.use((erro, req, res, next) => {
  if (erro.code === "ER_DUP_ENTRY") return res.status(409).json({ erro: "Esse registro já existe." });
  const status = erro.status || 500;
  if (status >= 500) console.error(erro);
  res.status(status).json({
    erro: status >= 500 ? "Erro interno." : status === 413 ? "Arquivo ou texto grande demais." : erro.message
  });
});

module.exports = app;
