import axios from "axios";

export async function extractCRMData(rows: any[]) {
  const prompt = `
You are an expert CRM data extraction engine.

Convert the CSV records into a JSON array.

Return ONLY a valid JSON array.

Do NOT include:
- markdown
- \`\`\`json
- explanations
- notes
- any text before or after the JSON

CRM Fields:
created_at
name
email
country_code
mobile_without_country_code
company
city
state
country
lead_owner
crm_status
crm_note
data_source
possession_time
description

Rules:
- Detect column names intelligently.
- Skip records having neither email nor phone.
- crm_status must only be:
GOOD_LEAD_FOLLOW_UP
DID_NOT_CONNECT
BAD_LEAD
SALE_DONE

CSV:
${JSON.stringify(rows)}
`;

  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "meta-llama/llama-3.1-8b-instruct",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.2,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    let text = response.data.choices[0].message.content;

    console.log("AI Response:");
    console.log(text);

    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return text;
  } catch (error: any) {
    console.error("OpenRouter Error:");

    if (error.response) {
      console.error(error.response.status);
      console.error(error.response.data);
    } else {
      console.error(error.message);
    }

    throw error;
  }
}