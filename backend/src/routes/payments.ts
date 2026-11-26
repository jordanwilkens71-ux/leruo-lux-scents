import { Router } from "express";
import crypto from "crypto";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

const generatePayfastSignature = (data: Record<string, string>, passPhrase?: string): string => {
  let query = "";
  for (const key of Object.keys(data)) {
    if (key !== "signature" && data[key] !== "") {
      query += `${key}=${encodeURIComponent(data[key].trim()).replace(/%20/g, "+")}&`;
    }
  }
  query = query.slice(0, -1);
  if (passPhrase && passPhrase.trim() !== "") {
    query += `&passphrase=${encodeURIComponent(passPhrase.trim()).replace(/%20/g, "+")}`;
  }
  return crypto.createHash("md5").update(query).digest("hex");
};

router.post("/checkout", async (req, res) => {
  try {
    const { userId, items, totalAmount } = req.body;

    const order = await prisma.order.create({
      data: {
        userId,
        totalAmount: Number(totalAmount),
        status: "PENDING",
        items,
      },
    });

    const payload: Record<string, string> = {
      merchant_id: process.env.PAYFAST_MERCHANT_ID || "10000100",
      merchant_key: process.env.PAYFAST_MERCHANT_KEY || "46f0cd6945ea8",
      return_url: process.env.RETURN_URL || "http://localhost:3000/checkout/success",
      cancel_url: process.env.CANCEL_URL || "http://localhost:3000/checkout/cancel",
      notify_url: process.env.NOTIFY_URL || "http://localhost:5000/api/payments/payfast-itn",
      m_payment_id: order.id,
      amount: Number(totalAmount).toFixed(2),
      item_name: `Leruo Lux Scents Order #${order.id.slice(0, 8)}`,
    };

    payload.signature = generatePayfastSignature(payload, process.env.PAYFAST_PASSPHRASE);

    return res.json({
      success: true,
      orderId: order.id,
      payfastUrl: process.env.PAYFAST_URL || "https://sandbox.payfast.co.za/eng/process",
      payload,
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

router.post("/payfast-itn", async (req, res) => {
  try {
    const data: Record<string, string> = { ...req.body };
    const expectedSignature = generatePayfastSignature(data, process.env.PAYFAST_PASSPHRASE);

    if (data.signature !== expectedSignature) {
      return res.status(400).send("Invalid signature");
    }

    const orderId = data.m_payment_id;
    if (data.payment_status === "COMPLETE") {
      await prisma.order.update({
        where: { id: orderId },
        data: { status: "PAID", payfastPaymentId: data.pf_payment_id },
      });
    } else {
      await prisma.order.update({
        where: { id: orderId },
        data: { status: "FAILED" },
      });
    }

    return res.status(200).send("OK");
  } catch {
    return res.status(500).send("ITN processing error");
  }
});

export default router;
