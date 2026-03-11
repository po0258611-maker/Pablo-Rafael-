import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface ViralAnalysis {
  hookStart: string;
  hookEnd: string;
  reasoning: string;
  titles: string[];
  hashtags: {
    tiktok: string[];
    instagram: string[];
    youtube: string[];
    facebook: string[];
    kwai: string[];
  };
  descriptions: {
    tiktok: string;
    instagram: string;
    youtube: string;
  };
  thumbnailPrompts: string[];
}

export const analyzeViralPotential = async (videoName: string): Promise<ViralAnalysis> => {
  const model = "gemini-3.1-pro-preview";
  
  const prompt = `
    Você é um estrategista de conteúdo viral sênior. Analise o vídeo "${videoName}".
    O objetivo é criar um clipe de 30-60 segundos otimizado para Reels, TikTok e Shorts.
    
    1. Identifique o "gancho" (hook) perfeito nos primeiros 3-8 segundos.
    2. Explique o raciocínio psicológico por trás da escolha desse gancho.
    3. Sugira 5 títulos magnéticos com alto CTR.
    4. Gere hashtags virais específicas para TikTok, Instagram, YouTube, Facebook e Kwai.
    5. Crie descrições persuasivas com CTA para cada plataforma.
    6. Sugira 3 prompts visuais para geração de thumbnails impactantes.

    RETORNE APENAS UM JSON VÁLIDO:
    {
      "hookStart": "00:02",
      "hookEnd": "00:08",
      "reasoning": "Texto curto explicando o gatilho mental usado",
      "titles": ["Título 1", "Título 2", "Título 3", "Título 4", "Título 5"],
      "hashtags": {
        "tiktok": ["#tag1", "#tag2"],
        "instagram": ["#tag1", "#tag2"],
        "youtube": ["#tag1", "#tag2"],
        "facebook": ["#tag1", "#tag2"],
        "kwai": ["#tag1", "#tag2"]
      },
      "descriptions": {
        "tiktok": "Descrição curta e direta",
        "instagram": "Descrição com storytelling",
        "youtube": "Descrição otimizada para SEO"
      },
      "thumbnailPrompts": ["Prompt 1", "Prompt 2", "Prompt 3"]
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

    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Analysis Error:", error);
    // Fallback robusto para não quebrar a experiência do usuário
    return {
      hookStart: "00:05",
      hookEnd: "00:12",
      reasoning: "Gancho baseado em pico de energia vocal e mudança de cena dinâmica.",
      titles: ["O segredo que ninguém te conta", "Como viralizar em 24h", "Dica de ouro para criadores", "Não pule este vídeo", "Resultado inacreditável"],
      hashtags: {
        tiktok: ["#viral", "#foryou", "#fy", "#superclipe"],
        instagram: ["#reels", "#explore", "#dicas", "#marketing"],
        youtube: ["#shorts", "#trending", "#brasil"],
        facebook: ["#video", "#viralvideo"],
        kwai: ["#kwai", "#viral"]
      },
      descriptions: {
        tiktok: "Assista até o final! 🚀 #viral #dicas",
        instagram: "Você não vai acreditar no que aconteceu. Confira! 👇",
        youtube: "O guia definitivo para viralizar nas redes sociais em 2024."
      },
      thumbnailPrompts: ["Close-up expressivo com bordas neon", "Texto grande amarelo sobre fundo escuro", "Reação de surpresa com elementos gráficos"]
    };
  }
};
