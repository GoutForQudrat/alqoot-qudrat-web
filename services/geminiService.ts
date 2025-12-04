import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

const getAiClient = (): GoogleGenAI => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }
  return aiClient;
};

export const createChatSession = (): Chat => {
  const ai = getAiClient();
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `أنت مساعد ذكي لمنصة "القوت للقدرات"، متخصص في مساعدة الطلاب على اجتياز اختبار القدرات السعودي (العامة).
      
      دورك هو:
      1. شرح المفاهيم الرياضية (الكمي) واللغوية (اللفظي).
      2. تقديم نصائح للدراسة وإدارة الوقت.
      3. تشجيع الطالب وتحفيزه.
      4. كن مختصراً، ودوداً، واستخدم اللغة العربية الفصحى المبسطة.
      
      إذا سألك الطالب عن الاشتراك أو الأسعار، أخبره أن المنصة تقدم تجربة مجانية لمدة 14 يوماً.`,
    },
  });
};

export const sendMessageToAi = async (chat: Chat, message: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "عذراً، لم أتمكن من معالجة طلبك حالياً.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};