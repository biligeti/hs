import nodemailer from "nodemailer";

type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  message: string;
};

function getEnv(name: string) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required env var: ${name}`);
  }
  return value;
}

function parseBoolean(value: string | undefined, fallback: boolean) {
  if (value === undefined) {
    return fallback;
  }

  return value.toLowerCase() === "true";
}

export async function sendContactEmail(payload: ContactPayload) {
  const user = getEnv("SMTP_USER");
  const pass = getEnv("SMTP_PASS");
  const host = process.env.SMTP_HOST || "smtp.hostinger.com";
  const secure = parseBoolean(process.env.SMTP_SECURE, false);
  const defaultPort = secure ? 465 : 587;
  const port = Number(process.env.SMTP_PORT || String(defaultPort));
  const tlsRejectUnauthorized = parseBoolean(
    process.env.SMTP_TLS_REJECT_UNAUTHORIZED,
    true,
  );

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    tls: {
      rejectUnauthorized: tlsRejectUnauthorized,
    },
    auth: {
      user,
      pass,
    },
  });

  const text = [
    `New message from Hidden Souls website`,
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone || "Not provided"}`,
    "",
    "Message:",
    payload.message,
  ].join("\n");

  await transporter.sendMail({
    from: `Hidden Souls Website <${user}>`,
    to: user,
    replyTo: payload.email,
    subject: `Website Contact: ${payload.name}`,
    text,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
        <h2 style="margin-bottom: 8px;">New message from Hidden Souls website</h2>
        <p><strong>Name:</strong> ${payload.name}</p>
        <p><strong>Email:</strong> ${payload.email}</p>
        <p><strong>Phone:</strong> ${payload.phone || "Not provided"}</p>
        <p><strong>Message:</strong></p>
        <p>${payload.message.replace(/\n/g, "<br />")}</p>
      </div>
    `,
  });
}
