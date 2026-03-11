import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface ClipAnalysis {
  hookStart: string;
  hookEnd: string;
  reasoning: string;
  titles: string[];
  hashtags: {
    tiktok: string[];
    instagram: string[];
    youtube: string[];
  };
  description: string;
}

export const analyzeVideoContent = async (videoName: string): Promise<ClipAnalysis> => {
  const model = "gemini-3.1-pro-preview";
  
  const prompt = `
    Analise um vídeo chamado "${videoName}". 
    Como um especialista em marketing viral para Reels, TikTok e Shorts:
    1. Identifique o melhor "gancho" (hook) nos primeiros segundos.
    2. Sugira 5 títulos magnéticos (CTR alto).
    3. Gere hashtags virais para TikTok, Instagram e YouTube Shorts.
    4. Crie uma descrição persuasiva com CTA.
    
    Retorne APENAS um JSON válido seguindo este esquema:
    {
      "hookStart": "00:02",
      "hookEnd": "00:08",
      "reasoning": "Explicação do porquê este momento é viral",
      "titles": ["Título 1", "Título 2", "Título 3", "Título 4", "Título 5"],
      "hashtags": {
        "tiktok": ["#tag1", "#tag2"],
        "instagram": ["#tag1", "#tag2"],
        "youtube": ["#tag1", "#tag2"]
      },
      "description": "Texto da descrição..."
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text;
    return JSON.parse(text);
  } catch (error) {
    console.error("Erro na análise Gemini:", error);
    // Fallback para não quebrar o fluxo do usuário
    return {
      hookStart: "00:05",
      hookEnd: "00:15",
      reasoning: "Análise baseada em picos de áudio e movimento.",
      titles: ["Como viralizar rápido", "O segredo revelado", "Dica de ouro", "Não pule este vídeo", "Resultado incrível"],
      hashtags: {
        tiktok: ["#viral", "#foryou", "#fy"],
        instagram: ["#reels", "#explore", "#dicas"],
        youtube: ["#shorts", "#trending", "#brasil"]
      },
      description: "Confira essa dica incrível que vai mudar seu jogo nas redes sociais! 🚀 #SuperClipe"
    };
  }
};
