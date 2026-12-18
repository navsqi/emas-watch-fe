import {
  buildSuccess,
  buildValidationError,
  parseBenchmarkQuery,
} from "@/lib/prices/http";
import { getBenchmarks } from "@/lib/prices/service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = parseBenchmarkQuery(searchParams);

  if (!parsed.ok) {
    return Response.json(buildValidationError(parsed.details, crypto.randomUUID()), {
      status: 400,
    });
  }

  return Response.json(buildSuccess(getBenchmarks(parsed.value)));
}
