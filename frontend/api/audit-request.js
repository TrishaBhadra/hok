export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { propertyName, phoneNumber } = req.body || {};

  if (!propertyName || !phoneNumber) {
    return res.status(400).json({ error: "Missing propertyName or phoneNumber" });
  }

  if (!process.env.RESEND_API_KEY || !process.env.LEAD_EMAIL) {
    console.error("Missing RESEND_API_KEY or LEAD_EMAIL environment variable");
    return res.status(500).json({ error: "Server misconfigured" });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "House of Kunj <onboarding@resend.dev>",
        to: [process.env.LEAD_EMAIL],
        subject: `New Free Audit Request — ${propertyName}`,
        text: `New lead from the House of Kunj website.\n\nProperty Name: ${propertyName}\nPhone Number: ${phoneNumber}`,
      }),
    });

    if (!response.ok) {
  const errText = await response.text();
  console.error("Resend error:", errText);
  return res.status(502).json({ error: errText });
}

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Audit request error:", err);
    return res.status(500).json({ error: "Server error" });
  }
}
