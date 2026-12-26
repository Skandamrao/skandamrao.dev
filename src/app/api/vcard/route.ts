import { NextResponse } from "next/server";
import { buildVCardString } from "@/lib/vcard";

export function GET() {
  const vcard = buildVCardString();

  return new NextResponse(vcard, {
    status: 200,
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="Skanda_M_Rao.vcf"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
