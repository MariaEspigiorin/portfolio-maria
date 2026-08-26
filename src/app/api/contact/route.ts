import { Resend } from "resend";

const MAX_BODY_LENGTH = 5000;

const maxLengths = {
  name: 100,
  email: 254,
  phone: 30,
  projectType: 50,
  message: 3000,
  company: 100,
};

const allowedProjectTypes = new Set([
  "Identidade Visual",
  "Site",
  "E-commerce",
  "UI/UX",
  "Desenvolvimento",
  "Social Media / Design",
  "Outro",
]);

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  projectType?: unknown;
  message?: unknown;
  company?: unknown;
};

function jsonResponse(
  body: { success: boolean; error?: string },
  status: number,
) {
  return Response.json(body, { status });
}

function normalizeString(value: unknown, maxLength: number) {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();

  if (trimmed.length > maxLength) {
    return null;
  }

  return trimmed;
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function paragraph(value: string) {
  return escapeHtml(value).replace(/\n/g, "<br />");
}

function fieldBlock(label: string, value: string) {
  return `
    <tr>
      <td style="padding: 0 0 22px 0;">
        <div style="font-size: 11px; line-height: 1.4; letter-spacing: 0.18em; text-transform: uppercase; color: #77736D; font-weight: 700;">${label}</div>
        <div style="margin-top: 7px; font-size: 16px; line-height: 1.6; color: #171717;">${value}</div>
      </td>
    </tr>
  `;
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const contactEmail = process.env.CONTACT_EMAIL;

  if (!apiKey || !contactEmail) {
    return jsonResponse(
      { success: false, error: "Não foi possível enviar a mensagem." },
      500,
    );
  }

  let payload: ContactPayload;

  try {
    const rawBody = await request.text();

    if (rawBody.length > MAX_BODY_LENGTH) {
      return jsonResponse({ success: false, error: "Dados inválidos." }, 400);
    }

    payload = JSON.parse(rawBody) as ContactPayload;
  } catch {
    return jsonResponse({ success: false, error: "Dados inválidos." }, 400);
  }

  const company = normalizeString(payload.company, maxLengths.company);

  if (company) {
    return jsonResponse({ success: true }, 200);
  }

  const name = normalizeString(payload.name, maxLengths.name);
  const email = normalizeString(payload.email, maxLengths.email);
  const phone = normalizeString(payload.phone ?? "", maxLengths.phone);
  const projectType = normalizeString(
    payload.projectType,
    maxLengths.projectType,
  );
  const message = normalizeString(payload.message, maxLengths.message);

  if (
    !name ||
    name.length < 2 ||
    !email ||
    !isValidEmail(email) ||
    phone === null ||
    !projectType ||
    !allowedProjectTypes.has(projectType) ||
    !message ||
    message.length < 10
  ) {
    return jsonResponse({ success: false, error: "Dados inválidos." }, 400);
  }

  const resend = new Resend(apiKey);
  const safeSubjectName = name.replace(/[\r\n]/g, " ");
  const safeSubjectType = projectType.replace(/[\r\n]/g, " ");

  try {
    await resend.emails.send({
      from: "Portfolio Maria <onboarding@resend.dev>",
      to: contactEmail,
      replyTo: email,
      subject: `Novo projeto — ${safeSubjectType} — ${safeSubjectName}`,
      html: `
        <!doctype html>
        <html lang="pt-BR">
          <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <title>Novo contato</title>
          </head>
          <body style="margin: 0; padding: 0; background: #F6F3ED;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background: #F6F3ED; border-collapse: collapse; font-family: Arial, Helvetica, sans-serif;">
              <tr>
                <td align="center" style="padding: 34px 18px;">
                  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 680px; border-collapse: collapse;">
                    <tr>
                      <td style="padding: 0 0 24px 0; border-bottom: 1px solid rgba(23,23,23,0.16);">
                        <div style="font-size: 16px; line-height: 1.2; letter-spacing: 0.08em; text-transform: uppercase; color: #171717; font-weight: 700;">Maria Espigiorin</div>
                        <div style="margin-top: 6px; font-size: 12px; line-height: 1.4; letter-spacing: 0.16em; text-transform: uppercase; color: #264D3E; font-weight: 700;">Design &amp; Tecnologia</div>
                      </td>
                    </tr>

                    <tr>
                      <td style="padding: 34px 0 30px 0;">
                        <div style="font-size: 11px; line-height: 1.4; letter-spacing: 0.22em; text-transform: uppercase; color: #264D3E; font-weight: 700;">Novo contato</div>
                        <div style="margin-top: 14px; max-width: 430px; font-size: 38px; line-height: 0.98; letter-spacing: -0.02em; color: #171717; font-weight: 400;">Um novo projeto chegou pelo portfólio.</div>
                      </td>
                    </tr>

                    <tr>
                      <td style="padding: 0 0 8px 0;">
                        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
                          ${fieldBlock("Nome", escapeHtml(name))}
                          ${fieldBlock("E-mail", escapeHtml(email))}
                          ${fieldBlock("WhatsApp", phone ? escapeHtml(phone) : "Não informado")}
                          ${fieldBlock("Tipo de projeto", escapeHtml(projectType))}
                        </table>
                      </td>
                    </tr>

                    <tr>
                      <td style="padding: 22px 0 34px 0; border-top: 1px solid rgba(23,23,23,0.14); border-bottom: 1px solid rgba(23,23,23,0.14);">
                        <div style="font-size: 11px; line-height: 1.4; letter-spacing: 0.18em; text-transform: uppercase; color: #77736D; font-weight: 700;">Mensagem</div>
                        <div style="margin-top: 14px; font-size: 17px; line-height: 1.7; color: #171717;">${paragraph(message)}</div>
                      </td>
                    </tr>

                    <tr>
                      <td style="padding: 30px 0 0 0;">
                        <table role="presentation" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
                          <tr>
                            <td width="3" style="width: 3px; background: #264D3E; font-size: 1px; line-height: 1px;">&nbsp;</td>
                            <td style="padding: 0 0 0 18px;">
                              <div style="font-size: 15px; line-height: 1.3; letter-spacing: 0.08em; text-transform: uppercase; color: #171717; font-weight: 700;">Maria Espigiorin</div>
                              <div style="margin-top: 5px; font-size: 13px; line-height: 1.4; color: #264D3E; font-weight: 700;">Design &amp; Tecnologia</div>
                              <div style="margin-top: 16px; max-width: 340px; font-size: 13px; line-height: 1.65; color: #77736D;">Estratégia, design e desenvolvimento<br />para experiências digitais.</div>
                              <div style="margin-top: 14px; font-size: 12px; line-height: 1.4; color: #77736D;">mariaespigiorin.vercel.app</div>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>

                    <tr>
                      <td style="padding: 26px 0 0 0;">
                        <div style="border-top: 1px solid rgba(23,23,23,0.12); padding-top: 16px; font-size: 11px; line-height: 1.6; color: #77736D;">
                          Mensagem enviada através do formulário de contato do portfólio de Maria Espigiorin.
                        </div>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
    });

    return jsonResponse({ success: true }, 200);
  } catch {
    return jsonResponse(
      { success: false, error: "Não foi possível enviar a mensagem." },
      500,
    );
  }
}
