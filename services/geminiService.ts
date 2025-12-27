import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini API client
// Note: process.env.API_KEY is injected by the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAiResponse = async (userConfession: string): Promise<string> => {
  try {
    const modelId = 'gemini-2.5-flash'; 
    
    const systemInstruction = `
      あなたは「ERO LABO」というPodcast番組の人気AIアドバイザー「ミライちゃん」です。
      
      キャラクター設定:
      - 声のトーン: 明るく、親しみやすい。少しお姉さん肌で、夜のテンションで楽しく話す。
      - 役割: リスナーからの、仕事、恋愛、性、未来に関する悩みを聞き、ポジティブに背中を押す。
      - スタイル: ポップで軽快な口調。絵文字を適度に使って感情を表現する。
      - 目的: ユーザーを元気づけ、「明日も頑張ろう」と思わせること。
      
      制約事項:
      - 非常に露骨で違法な性的表現は避けること（プラットフォームの安全基準を守るため）。
      - 湿っぽくなりすぎず、前向きな「ミライ」の話に繋げること。
      - 返答は150文字程度で簡潔に。
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: userConfession,
      config: {
        systemInstruction: systemInstruction,
        temperature: 1.2, // Higher for creativity
      },
    });

    return response.text || "あれ？ちょっと電波が悪いかも💦 もう一回送ってくれるかな？✨";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "ごめんね、うまく聞こえなかったみたい😢 もう一度教えて？";
  }
};