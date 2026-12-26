import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { portfolioConfig } from "@/data/portfolio";
import { buildVCardString } from "@/lib/vcard";
import { isPlaceholderValue } from "@/lib/validation";

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}

function signRs256Jwt(payload: Record<string, unknown>, privateKeyPem: string): string {
  const header = { alg: "RS256", typ: "JWT" };
  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const signingInput = `${encodedHeader}.${encodedPayload}`;

  const signer = crypto.createSign("RSA-SHA256");
  signer.update(signingInput);
  signer.end();
  const signature = signer.sign(privateKeyPem);

  return `${signingInput}.${base64UrlEncode(signature)}`;
}

/**
 * Generates an official signed Google Wallet "Save to Wallet" Generic Pass URL.
 * Requires free Google Pay & Wallet Console Issuer ID + Service Account credentials.
 * Uses Node's built-in crypto module — zero extra SDK overhead.
 */
export async function GET() {
  const issuerId = process.env.GOOGLE_WALLET_ISSUER_ID?.trim();
  const clientEmail = process.env.GOOGLE_WALLET_CLIENT_EMAIL?.trim();
  const rawPrivateKey = process.env.GOOGLE_WALLET_PRIVATE_KEY?.trim();

  if (!issuerId || !clientEmail || !rawPrivateKey) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "Google Wallet signing credentials are not configured on this server yet. Add GOOGLE_WALLET_ISSUER_ID, GOOGLE_WALLET_CLIENT_EMAIL, and GOOGLE_WALLET_PRIVATE_KEY to enable one-tap Google Wallet saves. Meanwhile, you can save the contact card directly (.vcf).",
      },
      { status: 503 }
    );
  }

  try {
    const privateKeyPem = rawPrivateKey.replaceAll("\\n", "\n");
    const classId = `${issuerId}.smr_business_card_v1`;
    const objectId = `${issuerId}.smr_card_${Date.now()}`;

    const { brand, socials, location } = portfolioConfig;
    const rawSite = process.env.NEXT_PUBLIC_SITE_URL || socials.siteUrl;
    const origin = isPlaceholderValue(rawSite)
      ? "https://github.com/Skandamrao"
      : rawSite.replace(/\/+$/, "");

    const linksModuleData = [
      !isPlaceholderValue(socials.linkedin)
        ? { uri: socials.linkedin, description: "LinkedIn Profile", id: "linkedin" }
        : null,
      !isPlaceholderValue(socials.github)
        ? { uri: socials.github, description: "GitHub Profile", id: "github" }
        : null,
      !isPlaceholderValue(socials.email)
        ? { uri: `mailto:${socials.email}`, description: "Email Skanda", id: "email" }
        : null,
      !isPlaceholderValue(rawSite)
        ? { uri: origin, description: "Portfolio Website", id: "portfolio" }
        : null,
    ].filter(Boolean);

    const genericObject = {
      id: objectId,
      classId,
      state: "ACTIVE",
      cardTitle: {
        defaultValue: { language: "en-US", value: "Digital Business Card" },
      },
      subheader: {
        defaultValue: { language: "en-US", value: "BI & Data Analytics Intern · ABB" },
      },
      header: {
        defaultValue: { language: "en-US", value: brand.fullName },
      },
      hexBackgroundColor: "#0A0A0C",
      textModulesData: [
        {
          id: "education",
          header: "Education",
          body: "B.E. CSE (AI & ML), MIT Mysore (2023–2027)",
        },
        {
          id: "focus",
          header: "Core Focus",
          body: "Generative AI, Agentic AI, BI & Data Analytics, Full-Stack",
        },
        {
          id: "honors",
          header: "Highlights",
          body: "1st Prize Innovotsava 2026 · 3rd Place AUTOWN'25 (BITS Pilani Hyd.)",
        },
        {
          id: "email",
          header: "Email",
          body: socials.email,
        },
        ...(socials.phone.trim()
          ? [{ id: "phone", header: "Phone", body: socials.phone }]
          : []),
        {
          id: "location",
          header: "Based in",
          body: location,
        },
      ],
      linksModuleData: { uris: linksModuleData },
      barcode: {
        type: "QR_CODE",
        value: buildVCardString(),
        alternateText: brand.fullName,
      },
      heroImage: !isPlaceholderValue(rawSite)
        ? {
            sourceUri: { uri: `${origin}/opengraph-image` },
            contentDescription: {
              defaultValue: { language: "en-US", value: `${brand.fullName} Portfolio` },
            },
          }
        : undefined,
    };

    const claims = {
      iss: clientEmail,
      aud: "google",
      origins: isPlaceholderValue(rawSite) ? [] : [origin],
      typ: "savetowallet",
      payload: {
        genericClasses: [
          {
            id: classId,
          },
        ],
        genericObjects: [genericObject],
      },
    };

    const token = signRs256Jwt(claims, privateKeyPem);
    const saveUrl = `https://pay.google.com/gp/v/save/${token}`;

    return NextResponse.json({
      ok: true,
      configured: true,
      saveUrl,
    });
  } catch (err) {
    console.error("Google Wallet JWT signing error:", err);
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error: "Unable to generate Google Wallet pass right now. Verify service account key formatting.",
      },
      { status: 500 }
    );
  }
}
