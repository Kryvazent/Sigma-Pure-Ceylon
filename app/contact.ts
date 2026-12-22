const configured = process.env.WHATSAPP_NUMBER?.trim().replace(/[\s()-]/g, "") ?? "";
// Leave the recipient open while the example number is in use.
export const phone = /^\+?[1-9]\d{6,14}$/.test(configured) ? configured.replace(/^\+/, "") : "";
