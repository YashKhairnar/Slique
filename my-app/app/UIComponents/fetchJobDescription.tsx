const { GoogleGenerativeAI } = require("@google/generative-ai");

const fetchJobSuggestion = async (questionObj, inputText, formDataArray) => {
  // Use your Gemini API key here. If you prefer, you could change the env variable name.
  const apiKey = process.env.NEXT_PUBLIC_HUGGINGFACE_API_KEY;
  if (!apiKey) {
    console.error("API Key is missing");
    return "Error: Missing API Key";
  }

  try {
    // Build context from the frontend form's answered questions.
    const formDetails = formDataArray
      .map(item => `Question: ${item.question}\nAnswer: ${item.answer}`)
      .join("\n\n");
    
    console.log(formDetails);
    // Use the original prompt and append the form data context.
    const prompt = `Generate a clear, professional description between 50 and 80 words based on the question: ${questionObj.question}, the provided details: ${inputText}, and the contextual information from previous responses: ${formDetails}. Ensure the description is well-structured, precise, and appropriately tailored depending on whether the question is 'Describe the job in detail' or 'Additional Information.' The final output should be a single, polished paragraph without unnecessary explanations or meta commentary.If the question is 'additional information'please use really good english and elaborate based on the context given and in not less than 60 words.`;

    // Initialize the Gemini client and select the desired model.
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Generate content using the Gemini model.
    const result = await model.generateContent(prompt);
    let generatedText = result.response.text();
    console.log("Raw Gemini API Response:", generatedText);

    // Remove any chain-of-thought content wrapped in <think> ... </think> tags.
    const cleanedText = generatedText.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
    console.log("Cleaned Gemini API Response:", cleanedText);

    return cleanedText;
  } catch (error) {
    console.error("Error fetching suggestion:", error.message);
    return `Error: ${error.message}`;
  }
};

export default fetchJobSuggestion;
