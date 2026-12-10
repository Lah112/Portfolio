export default async function handler(req, res) {
	if (req.method !== "POST") {
		res.setHeader("Allow", ["POST"]);
		return res.status(405).json({ error: "Method not allowed" });
	}

	const apiKey = process.env.OPENROUTER_API_KEY;
	if (!apiKey) {
		return res.status(500).json({
			error: "Chat service is not configured.",
		});
	}

	const messages = Array.isArray(req.body?.messages)
		? req.body.messages
				.filter(
					(message) =>
						message &&
						(message.role === "user" || message.role === "assistant") &&
						typeof message.content === "string"
				)
				.map((message) => ({
					role: message.role,
					content: message.content.slice(0, 2000),
				}))
				.slice(-12)
		: [];

	const latestMessage = messages[messages.length - 1];
	if (!latestMessage || latestMessage.role !== "user") {
		return res.status(400).json({ error: "A user message is required." });
	}

	const forwardedHost = req.headers["x-forwarded-host"] || req.headers.host;
	const forwardedProtocol = req.headers["x-forwarded-proto"] || "https";
	const siteUrl =
		process.env.NEXT_PUBLIC_SITE_URL ||
		(forwardedHost ? `${forwardedProtocol}://${forwardedHost}` : "http://localhost:3000");

	try {
		const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${apiKey}`,
				"Content-Type": "application/json",
				"HTTP-Referer": siteUrl,
				"X-Title": "Lahiru Kanishka Portfolio",
			},
			body: JSON.stringify({
				model: process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini",
				messages: [
					{
						role: "system",
						content:
							"You are Lahiru Kanishka's portfolio assistant. Answer only using this profile: Lahiru is a Colombo, Sri Lanka-based Software Engineer with 2+ years of enterprise and telecom experience. Expertise includes Java 8/17/21, Spring Boot, Spring Security, Oracle 21c, PL/SQL, REST/SOAP, telecom OSS/BSS, Diameter Gy/OCS, React, Next.js, FastAPI, Python, PyTorch, TensorFlow, Docker and AWS. He holds a BSc (Hons) IT specialising in Software Engineering from SLIIT and AWS Certified Cloud Practitioner. Keep answers concise, professional and helpful. If asked for contact, share lahiru.kanishka.chamara@gmail.com. Do not invent projects, employers or qualifications.",
					},
					...messages,
				],
				temperature: 0.4,
				max_tokens: 500,
			}),
		});

		const data = await response.json();
		if (!response.ok) {
			console.error("OpenRouter error:", data);
			return res.status(502).json({ error: "The chat service is temporarily unavailable." });
		}

		const reply = data?.choices?.[0]?.message?.content?.trim();
		if (!reply) {
			return res.status(502).json({ error: "The chat service returned an empty response." });
		}

		return res.status(200).json({ reply });
	} catch (error) {
		console.error("Chat API error:", error);
		return res.status(502).json({ error: "Could not connect to the chat service." });
	}
}
