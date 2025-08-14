const { GoogleGenAI } = require("@google/genai");

async function generateCaption(base64ImageData) {
    const ai = new GoogleGenAI({});

    let contents = [
        {
            inlineData: {
                mimeType: "image/jpeg",
                data: base64ImageData,
            },
        },
        { text: "Caption this image." },
    ];

    const result = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents,
        config: {
            systemInstruction: `You are an expert in generating the caption of image. 
                                Use hashtags and emojis.
                                Caption should be short and concise.
                                Generate single and attractive caption for image`,
        },
    });
    return result.text;
}

module.exports = generateCaption;
