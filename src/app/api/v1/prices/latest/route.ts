import {
  buildSuccess,
  buildValidationError,
  parseLatestQuery,
} from "@/lib/prices/http";
import { getLatestPrices } from "@/lib/prices/service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = parseLatestQuery(searchParams);

  if (!parsed.ok) {
    return Response.json(buildValidationError(parsed.details, crypto.randomUUID()), {
      status: 400,
    });
  }

  return Response.json(buildSuccess(getLatestPrices(parsed.value)));
}
