import "dotenv/config";

// Gemini chat helper for Intillexa
const getGeminiAPIResponse = async (message) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set in Backend/.env");
  }

  const url =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent" +
    `?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`;

  const body = {
    contents: [
      {
        role: "user",
        parts: [{ text: message }],
      },
    ],
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);
      throw new Error(data.error?.message || "Gemini API request failed");
    }

    const parts = data?.candidates?.[0]?.content?.parts;
    const text = parts?.map((p) => p.text).join(" ") || "";

    if (!text) {
      console.error("Unexpected Gemini response shape:", data);
      throw new Error("No content in Gemini response");
    }

    return text;
  } catch (err) {
    console.error("Error in getGeminiAPIResponse:", err);
    throw err;
  }
};

export default getGeminiAPIResponse;

