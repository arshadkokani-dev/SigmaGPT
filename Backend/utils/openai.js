import "dotenv/config";

const getOpenAIAPIResponse = async (message) => {
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.GROQ_API_KEY}` // keep whatever env variable name you currently have here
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
        return data.choices[0].message.content;
    } catch (err) {
        console.log(err);
    }
};

export default getOpenAIAPIResponse;