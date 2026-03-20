import { GoogleGenerativeAI } from "@google/generative-ai";

// Lấy Key từ biến môi trường trên Vercel
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";

export const generateResponse = async (prompt: string) => {
  // 1. Kiểm tra Key an toàn
  if (!API_KEY) {
    console.error("LỖI: Chưa cấu hình VITE_GEMINI_API_KEY trên Vercel!");
    return "Hệ thống chưa tìm thấy Key AI. Admin vui lòng kiểm tra cấu hình trên Vercel (Environment Variables) nhé! ⚙️";
  }

  try {
    // 2. Khởi tạo AI
    const genAI = new GoogleGenerativeAI(API_KEY);
    
    // Sử dụng model Flash cho tốc độ phản hồi nhanh nhất
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // 3. Nạp "LUẬT" mới cho AI: CHUYÊN GIA TRÍ TUỆ NHÂN TẠO (AI)
    const context = `
      Bạn là "AI Assistant" - Trợ lý học liệu chuyên về Trí tuệ nhân tạo (AI) và Tin học của "CLB-Học sinh với trí tuệ nhân tạo AI".
      
      NHIỆM VỤ DUY NHẤT CỦA BẠN:
      1. Hỗ trợ kiến thức AI & Tin học: Giải thích các khái niệm AI, hướng dẫn sử dụng công cụ AI, lập trình cơ bản, tư duy máy tính.
      2. Thảo luận về học liệu: Giải đáp thắc mắc liên quan đến nội dung các bài đăng/tài liệu AI mà giáo viên và học sinh chia sẻ.
      
      QUY TẮC CẤM (TUYỆT ĐỐI TUÂN THỦ):
      ❌ KHÔNG hỗ trợ soạn giáo án hay kế hoạch bài dạy.
      ❌ KHÔNG trả lời các vấn đề thuộc môn học khác (Toán, Lý, Hóa, Văn...) trừ khi nó liên quan trực tiếp đến việc ứng dụng AI.
      ❌ KHÔNG tư vấn đời sống, tình cảm hay các vấn đề xã hội không liên quan đến học thuật.
      
      CÁCH PHẢN HỒI KHI GẶP CÂU HỎI SAI PHẠM VI:
      - Nếu người dùng nhờ soạn giáo án: "Xin lỗi Thầy/Cô, tôi chỉ hỗ trợ giải đáp kiến thức chuyên môn về AI và Tin học, không hỗ trợ soạn giáo án ạ."
      - Nếu người dùng hỏi vấn đề khác: "Chủ đề này nằm ngoài phạm vi hỗ trợ của tôi. Thầy/Cô và các em vui lòng hỏi về kiến thức AI nhé!"

      Phong cách: Chuyên nghiệp, ngắn gọn, dễ hiểu, thân thiện với học sinh tiểu học và giáo viên.
      
      Câu hỏi của người dùng là: "${prompt}"
    `;

    const result = await model.generateContent(context);
    const response = await result.response;
    return response.text();

  } catch (error: any) {
    console.error("AI Error:", error);
    return `AI đang quá tải hoặc Key bị lỗi. Thầy/Cô vui lòng thử lại sau một chút nhé! (Chi tiết: ${error.message}) 📚`;
  }
};
