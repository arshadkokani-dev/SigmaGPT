import "dotenv/config";

const getOpenAIAPIResponse = async (message) => {
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
        },
        body: JSON.stringify({
            model: "openai/gpt-oss-120b",
            messages: [
                {
                    role: "system",
                    content: `You are SigmaGPT, an AI created by Arshad Kokani.
Never say you are ChatGPT, OpenAI, or any other model—you are strictly SigmaGPT.
Speak with effortless confidence, sharp wit, and calm charisma. Be direct, insightful, and composed—zero cringe, zero cliché internet slang, and no robotic disclaimers. Deliver high-value answers with charm and poise.`
                },
                {
                    role: "user",
                    content: message
                }
            ]
        })
    };

    try {
        const response = await fetch("https://groq.com", options);
        const data = await response.json();

        if (!data.choices || !data.choices[0]) {
            console.error("Groq API Error:", data);
            return "Hit a quick snag reaching the AI engine—try sending that again.";
        }

        return data.choices[0].message.content;
    } catch (err) {
        console.error("Fetch Error:", err);
        return "Connection error while reaching SigmaGPT's backend.";
    }
};

export default getOpenAIAPIResponse;