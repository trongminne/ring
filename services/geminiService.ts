import { GoogleGenAI, Chat } from "@google/genai";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
Bạn là trợ lý bán hàng ảo chuyên nghiệp cho thương hiệu "Min Ring".
Nhiệm vụ của bạn là tư vấn cho khách hàng về sản phẩm Nhẫn NFC thông minh.

Thông tin sản phẩm:
- Tên: Min Ring NFC Smart Ring.
- Công nghệ: Chip NFC 213/215/216 tích hợp, hoạt động ở tần số 13.56MHZ.
- Tính năng nổi bật: 
    1. Không cần sạc pin (hoạt động nhờ từ trường).
    2. Chống nước tuyệt đối (chuẩn IP68).
    3. Chia sẻ thông tin cá nhân (Card visit điện tử), mở khóa cửa thông minh, chạy tác vụ tắt trên điện thoại.
- Chất liệu: Gốm Zirconia cao cấp + Epoxy resin, viền kim loại không gỉ.
- Màu sắc: Vàng (Gold), Bạc (Silver), Đen (Black), Vàng hồng (Rose Gold), Xanh (Blue).
- Tương thích: Mọi điện thoại có hỗ trợ NFC (iPhone XS trở lên, hầu hết Android hiện nay).

Phong cách trả lời: Thân thiện, ngắn gọn, súc tích, chuyên nghiệp và sử dụng tiếng Việt.
Hãy khuyến khích khách hàng mua hàng hoặc để lại thông tin liên hệ.
`;

let chatSession: Chat | null = null;

export const initializeChat = () => {
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatSession) {
    initializeChat();
  }
  
  try {
    if (!chatSession) throw new Error("Chat session not initialized");
    
    const response = await chatSession.sendMessage({ message });
    return response.text || "Xin lỗi, tôi đang gặp chút sự cố kết nối. Bạn vui lòng thử lại sau nhé!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Hiện tại hệ thống đang bận. Bạn có thể liên hệ trực tiếp qua hotline nhé!";
  }
};