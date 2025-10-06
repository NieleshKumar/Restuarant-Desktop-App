import moment from "moment";

// ESC/POS control codes
const ESC = "\x1B";
const GS = "\x1D";
const LF = "\x0A";
const BOLD_ON = ESC + "E" + "\x01";
const BOLD_OFF = ESC + "E" + "\x00";
const CENTER = ESC + "a" + "\x01";
const LEFT = ESC + "a" + "\x00";

const LINE_WIDTH = 32;

// Helper to pad text
function padRight(text, length) {
  text = sanitizeText(text);
  return text.length >= length ? text.slice(0, length) : text + " ".repeat(length - text.length);
}

function padLeft(text, length) {
  text = sanitizeText(text);
  return text.length >= length ? text.slice(0, length) : " ".repeat(length - text.length) + text;
}

// Sanitize input text for ESC/POS
function sanitizeText(text) {
  if (!text) return "";
  // Remove non-printable/control chars except LF
  return String(text).replace(/[^\x20-\x7E\x0A]/g, "");
}

function printItemLine(name, qty, lineWidth = 32, qtyWidth = 5) {
  name = sanitizeText(name);
  qty = sanitizeText(String(qty));

  const nameWidth = lineWidth - qtyWidth;
  const lines = [];

  for (let i = 0; i < name.length; i += nameWidth) {
    lines.push(name.substring(i, i + nameWidth));
  }

  const qtyPos = Math.floor(lines.length / 2);

  let output = "";
  lines.forEach((line, i) => {
    if (i === qtyPos) {
      output += padRight(line, nameWidth) + padLeft(qty, qtyWidth) + LF;
    } else {
      output += padRight(line, nameWidth) + " ".repeat(qtyWidth) + LF;
    }
  });
  return output;
}

export const generatePrintCommands = ({ orderData }) => {
  const restaurantName = sanitizeText(orderData?.restaurantId?.restaurantName || "");
  const orderId = String(orderData?.orderId || "");
  const orderItems = orderData?.orderItems || [];
  const orderIdNormal = `${orderId}`.slice(0, -4);
  const orderIdBold = `${orderId}`.slice(-4);
  const acceptedAt = orderData?.acceptedAt ? orderData?.acceptedAt :  new Date().valueOf();
  const cookingInstructions = sanitizeText(orderData?.cookingInstructions || "");

  let text = "";

  // Header
  text += CENTER + BOLD_ON + restaurantName + BOLD_OFF + LF;
  text += sanitizeText(moment(acceptedAt).format("YYYY-MM-DD HH:mm:ss")) + LF;
  text += "KOT - 1" + LF + LF;
// Header
text += CENTER + BOLD_ON + restaurantName + BOLD_OFF + LF;
text += sanitizeText(moment(acceptedAt).format("YYYY-MM-DD HH:mm:ss")) + LF;
text += "KOT - 1" + LF + LF;
  // Order info
  text += LEFT;
  text += "FudEaze :" + orderIdNormal + BOLD_ON + orderIdBold + BOLD_OFF + LF;
  text += BOLD_ON + "Delivery" + BOLD_OFF + LF;
  text += "-".repeat(LINE_WIDTH) + LF;

  // Items header
  text += padRight("Item", 27) + padLeft("Qty", 5) + LF;
  text += "-".repeat(LINE_WIDTH) + LF;

  orderData?.items?.forEach((item) => {
    text += printItemLine(item?.itemData?.name || "", item?.qty || "", LINE_WIDTH, 5);
  });

  text += "-".repeat(LINE_WIDTH) + LF;

  // Customer notes
  if (cookingInstructions) {
    text += BOLD_ON + "Customer Notes:" + BOLD_OFF + cookingInstructions + LF + LF;
  }

  // Payment / prep
  text += "Payment Status : Online Paid" + LF;

  // Delivery details
  text += BOLD_ON + "Delivery Passcode :" + orderIdBold + BOLD_OFF + LF;

  // Footer
  text += CENTER + "Kitchen KOT" + LF;

  // Feed & Cut
  text += ESC + "d" + "\x05"; // feed 5 lines
  text += GS + "V" + "\x41" + "\x00"; // full cut command

  return text;
};
