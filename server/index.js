import "dotenv/config";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import mongoose from "mongoose";
import nodemailer from "nodemailer";
import ContactMessage from "./models/ContactMessage.js";

const app = express();
const port = Number(process.env.PORT) || 5000;
const allowedOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";
let databaseStatus = process.env.MONGODB_URI ? "connecting" : "not-configured";

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: allowedOrigin }));
app.use(express.json({ limit: "10kb" }));

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => { databaseStatus = "connected"; })
    .catch((error) => {
      databaseStatus = "unavailable";
      console.error("MongoDB connection failed:", error);
    });
}

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Too many messages. Please wait a little before trying again." },
});

app.get("/api/health", (_request, response) => response.json({ status: "ok", database: databaseStatus }));

app.post("/api/contact", contactLimiter, async (request, response) => {
  const { name, email, subject, message } = request.body || {};
  const fields = [
    ["name", name, 100],
    ["email", email, 254],
    ["subject", subject, 160],
    ["message", message, 5000],
  ];

  for (const [field, value, maximum] of fields) {
    if (typeof value !== "string" || !value.trim() || value.length > maximum) {
      return response.status(400).json({ error: `Please provide a valid ${field}.` });
    }
  }
  if (message.trim().length < 10) {
    return response.status(400).json({ error: "Please write a message of at least 10 characters." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return response.status(400).json({ error: "Please provide a valid email address." });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO || !CONTACT_FROM) {
    return response.status(503).json({ error: "Email delivery is not configured yet. Please email me directly." });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 587,
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transporter.sendMail({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      replyTo: { name: name.trim(), address: email.trim() },
      subject: `Portfolio: ${subject.trim()}`,
      text: `From: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`,
    });
    let archiveWarning = "";
    if (databaseStatus === "connected") {
      try {
        await ContactMessage.create({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        });
      } catch (storageError) {
        archiveWarning = " Email delivery succeeded, but message archiving failed.";
        console.error("Contact message archival failed:", storageError);
      }
    } else if (process.env.MONGODB_URI) {
      archiveWarning = " Email delivery succeeded, but MongoDB is unavailable.";
    }
    return response.status(200).json({ message: `Thanks for reaching out. Your message is on its way.${archiveWarning}` });
  } catch (error) {
    console.error("Contact email delivery failed:", error);
    return response.status(502).json({ error: "Email delivery failed. Please try again or email me directly." });
  }
});

app.use((error, _request, response, _next) => {
  if (error instanceof SyntaxError && "body" in error) {
    return response.status(400).json({ error: "The request body must be valid JSON." });
  }
  console.error("Unhandled API error:", error);
  return response.status(500).json({ error: "An unexpected server error occurred." });
});

app.listen(port, () => {
  console.log(`Portfolio API listening on port ${port}`);
});
