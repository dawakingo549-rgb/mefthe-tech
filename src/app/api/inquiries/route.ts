import {
  type InquiryRecord,
  readInquiries,
  writeInquiries,
} from "@/lib/inquiries-store";

const maxBodyBytes = 1_000_000;
const inquiryRecipient = process.env.INQUIRY_TO_EMAIL || "mefthe.tech7@gmail.com";

function stringField(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

async function sendInquiryEmail(record: InquiryRecord): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.INQUIRY_FROM_EMAIL;

  // Keep the inquiry saved even when email settings have not been configured.
  if (!apiKey || !fromEmail) {
    console.error(
      "Inquiry email not sent: RESEND_API_KEY or INQUIRY_FROM_EMAIL is missing.",
    );
    return false;
  }

  const rows = [
    ["Inquiry ID", record.id],
    ["Client name", record.fullName],
    ["Client email", record.email],
    ["Company", record.company || "Not provided"],
    ["Requested service", record.service],
    ["Budget", record.budget || "Not provided"],
    ["Submitted at", record.submittedAt],
  ];

  const detailsHtml = rows
    .map(
      ([label, value]) =>
        `<tr>
          <th style="padding:10px;text-align:left;border-bottom:1px solid #e5e7eb;">${escapeHtml(label)}</th>
          <td style="padding:10px;border-bottom:1px solid #e5e7eb;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join("");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [inquiryRecipient],
        reply_to: record.email,
        subject: `New project inquiry ${record.id} — ${record.service}`,
        html: `
          <div style="font-family:Arial,sans-serif;color:#172033;max-width:680px;margin:0 auto;">
            <h2 style="color:#252b46;">New Meftha Tech project inquiry</h2>
            <p>A client has submitted a new inquiry through your website.</p>
            <table style="width:100%;border-collapse:collapse;">${detailsHtml}</table>
            <h3 style="margin-top:24px;">Project description</h3>
            <div style="padding:16px;background:#f4f6fa;border-radius:8px;white-space:pre-wrap;">${escapeHtml(record.description)}</div>
          </div>
        `,
        text: [
          "New Meftha Tech project inquiry",
          ...rows.map(([label, value]) => `${label}: ${value}`),
          "",
          "Project description:",
          record.description,
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Resend email error:", response.status, errorText);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Unable to reach Resend:", error);
    return false;
  }
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > maxBodyBytes) {
    return Response.json(
      { ok: false, error: "Request is too large." },
      { status: 413 },
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Invalid request body.");
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return Response.json(
      { ok: false, error: "Please send a valid project inquiry." },
      { status: 400 },
    );
  }

  const fullName = stringField(body.fullName);
  const email = stringField(body.email);
  const company = stringField(body.company);
  const service = stringField(body.service);
  const budget = stringField(body.budget);
  const description = stringField(body.description);

  const fields: Record<string, string> = {};
  if (fullName.length < 2 || fullName.length > 120) {
    fields.fullName = "Please enter your full name (2–120 characters).";
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fields.email = "Please enter a valid email address.";
  }
  if (!service || service.length > 120) {
    fields.service = "Please select a service.";
  }
  if (company.length > 160) {
    fields.company = "Company name must be 160 characters or fewer.";
  }
  if (budget.length > 100) {
    fields.budget = "Please choose a valid budget range.";
  }
  if (description.length < 10 || description.length > 5_000) {
    fields.description = "Please describe your project in 10–5,000 characters.";
  }

  if (Object.keys(fields).length > 0) {
    return Response.json(
      {
        ok: false,
        error: "Please review the highlighted fields.",
        fields,
      },
      { status: 400 },
    );
  }

  try {
    const existing = await readInquiries();
    const nextNumber = existing.reduce((highest, record) => {
      const match = /^MFT-(\d+)$/.exec(record.id);
      return match ? Math.max(highest, Number(match[1])) : highest;
    }, 100);

    const record: InquiryRecord = {
      id: "MFT-" + String(nextNumber + 1).padStart(4, "0"),
      fullName,
      email,
      ...(company ? { company } : {}),
      service,
      ...(budget ? { budget } : {}),
      description,
      submittedAt: new Date().toISOString(),
      status: "received",
    };

    await writeInquiries([...existing, record]);

    // Save first, then email. A temporary email outage won't lose the inquiry
    // or cause the client to submit the same form again.
    const emailSent = await sendInquiryEmail(record);

    return Response.json(
      {
        ok: true,
        inquiry: {
          id: record.id,
          fullName: record.fullName,
          service: record.service,
          submittedAt: record.submittedAt,
          status: record.status,
        },
        emailSent,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Unable to process project inquiry:", error);
    return Response.json(
      {
        ok: false,
        error: "Unable to save your inquiry right now. Please try again.",
      },
      { status: 500 },
    );
  }
}
