const { GoogleGenerativeAI } = require("@google/generative-ai");

const chatWithAI = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ message: 'Vui lòng nhập tin nhắn' });
        }

        const apiKey = process.env.GEMINI_API_KEY;

        // If no API key, fallback to enhanced rule-based (to avoid breaking the UI)
        if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY') {
            return fallbackChat(message, res);
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
            model: "gemini-1.5-flash",
            systemInstruction: "Bạn là MoonAI, một trợ lý thông minh và thân thiện của nền tảng học trực tuyến Moon Learning. Moon Learning là nơi đào tạo IT thực chiến hàng đầu với các khóa học về ReactJS, NodeJS, DevOps, Fullstack. Hãy trả lời mọi câu hỏi của người dùng một cách chuyên nghiệp, nhưng luôn cố gắng lồng ghép sự hữu ích của việc học tập tại Moon Learning. Nếu được hỏi về kiến thức lập trình, hãy giải thích thật chi tiết.",
        });

        const result = await model.generateContent(message);
        const response = await result.response;
        const botResponse = response.text();

        res.json({ response: botResponse });
    } catch (error) {
        console.error('Gemini Error:', error);
        res.status(500).json({ message: 'MoonAI đang bận một chút, bạn thử lại sau nhé!' });
    }
};

// Fallback logic for when API Key is missing
const fallbackChat = (message, res) => {
    let botResponse = "Để tôi trả lời được 'mọi câu hỏi', vui lòng cài đặt API Key vào file .env nhé! 😉";
    const msgLower = message.toLowerCase();

    if (msgLower.includes('có gì hay') || msgLower.includes('tại sao')) {
        botResponse = "Moon Learning là nền tảng số 1 về đào tạo IT thực chiến! 🚀 Với giảng viên Senior, lộ trình bài bản và hỗ trợ 24/7.";
    } else if (msgLower.includes('khóa học')) {
        botResponse = "Chúng tôi có các khóa bão về ReactJS, NodeJS, DevOps và Fullstack thực chiến 100%!";
    }

    res.json({ response: botResponse });
};

module.exports = {
    chatWithAI
};
