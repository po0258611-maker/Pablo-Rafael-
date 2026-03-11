import express from "express";
import { createServer as createViteServer } from "vite";
import { exec } from "child_process";
import path from "path";
import fs from "fs";
import multer from "multer";

const app = express();
const PORT = 3000;

// Configuração de upload
const upload = multer({ dest: "uploads/" });

async function startServer() {
  // API: Detecção de Cenas via FFmpeg
  app.post("/api/analyze-scenes", upload.single("video"), (req, res) => {
    if (!req.file) return res.status(400).json({ error: "Nenhum vídeo enviado" });

    const inputPath = req.file.path;
    const logPath = `${inputPath}.scenes.log`;

    // Comando FFmpeg para detectar mudanças de cena (gt=0.3)
    const command = `ffmpeg -i ${inputPath} -filter:v "select='gt(scene,0.3)',showinfo" -f null - 2> ${logPath}`;

    exec(command, (error) => {
      if (error) {
        console.error("FFmpeg Error:", error);
        return res.status(500).json({ error: "Erro ao processar vídeo" });
      }

      // Ler o log e extrair os timestamps das cenas
      const logContent = fs.readFileSync(logPath, "utf8");
      const sceneMatches = logContent.match(/pts_time:([0-9.]+)/g) || [];
      const timestamps = sceneMatches.map(m => parseFloat(m.split(":")[1]));

      // Limpar arquivos temporários
      fs.unlinkSync(inputPath);
      fs.unlinkSync(logPath);

      res.json({ 
        success: true, 
        scenes: timestamps,
        suggestedHook: timestamps.length > 0 ? timestamps[0] : 0
      });
    });
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", ffmpeg: "ready" });
  });

  // Vite middleware para desenvolvimento
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve("dist/index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SuperClipe Server running on http://localhost:${PORT}`);
  });
}

startServer();
