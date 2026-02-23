const express = require('express');
const { GoogleGenerativeAI } = require("@google/generative-ai");
const app = express();
app.use(express.json());

const genAI = new GoogleGenerativeAI("AIzaSyDRb_vHsy3Lwh8YlbQihF9ifRCZ7WlFb70");

app.post('/generate', async (req, res) => {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        
        // AI에게 주는 강력한 지침 (System Instruction)
        const systemPrompt = "You are a specialized Roblox Luau script generator. " +
                             "Rules: 1. Output ONLY raw code. 2. No markdown blocks. " +
                             "3. No explanations. 4. If dangerous, output '-- Error'.";
        
        const userPrompt = req.body.prompt;
        const result = await model.generateContent(systemPrompt + "\n\nUser request: " + userPrompt);
        const response = await result.response;
        
        // 마크다운 기호 제거 로직
        let code = response.text().replace(/```lua|```/g, "").trim();
        
        console.log("생성된 코드:\n", code);
        res.json({ code: code });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "API 요청 실패" });
    }
});

app.listen(3000, () => console.log('서버가 3000번 포트에서 작동 중입니다.'));