import emailjs from "@emailjs/browser";

const serviceId =
  import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() ?? "service_226r9io";
const publicKey =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() ?? "fcjEy6gtr_yqAOTeT";

const templateIds = {
  contact:
    import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID?.trim() ??
    "template_xtkxvgr",
  careers:
    import.meta.env.VITE_EMAILJS_CAREERS_TEMPLATE_ID?.trim() ??
    "template_xtkxvgr",
  getStarted:
    import.meta.env.VITE_EMAILJS_GET_STARTED_TEMPLATE_ID?.trim() ??
    "template_xtkxvgr",
} as const;

type TemplateKey = keyof typeof templateIds;

const ensureConfig = (templateKey: TemplateKey) => {
  if (!serviceId) {
    throw new Error("EmailJS service ID is not configured.");
  }

  if (!publicKey) {
    throw new Error("EmailJS public key is not configured.");
  }

  const templateId = templateIds[templateKey];
  if (!templateId) {
    throw new Error(`EmailJS template id for "${templateKey}" is not configured.`);
  }

  return templateId;
};

export const sendEmail = <T extends Record<string, unknown>>(
  templateKey: TemplateKey,
  params: T
) => {
  const templateId = ensureConfig(templateKey);
  return emailjs.send(serviceId, templateId, params, {
    publicKey,
  });
};

export const sendEmailForm = (
  templateKey: TemplateKey,
  form: HTMLFormElement
) => {
  const templateId = ensureConfig(templateKey);
  return emailjs.sendForm(serviceId, templateId, form, {
    publicKey,
  });
};

export const emailTemplateIds = templateIds;
