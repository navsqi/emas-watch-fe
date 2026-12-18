import {
  buildSuccess,
  buildValidationError,
  parseCompareQuery,
} from "@/lib/prices/http";
import { getPriceComparison } from "@/lib/prices/service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = parseCompareQuery(searchParams);

  if (!parsed.ok) {
    return Response.json(buildValidationError(parsed.details, crypto.randomUUID()), {
      status: 400,
    });
  }

  return Response.json(buildSuccess(getPriceComparison(parsed.value)));
}
