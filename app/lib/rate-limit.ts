type Entry = { count: number; resetAt: number };

// Per-process fallback. Configure an edge/shared-store limiter at the host for
// deployments with multiple instances or serverless workers.
const buckets = new Map<string, Entry>();

export function rateLimit(key: string, limit: number, windowMs: number, now = Date.now()) {
  if (buckets.size > 10_000) {
    for (const [bucket, value] of buckets) if (value.resetAt <= now) buckets.delete(bucket);
  }
  const entry = buckets.get(key);
  if (!entry || entry.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (entry.count >= limit) return { allowed: false, retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000) };
  entry.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

export async function readBoundedBody(request: Request, maxBytes: number) {
  const declaredLength = Number(request.headers.get('content-length') || 0);
  if (declaredLength > maxBytes) throw new Error('REQUEST_TOO_LARGE');
  const reader = request.body?.getReader();
  if (!reader) return '';
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      throw new Error('REQUEST_TOO_LARGE');
    }
    chunks.push(value);
  }
  const bytes = Buffer.concat(chunks.map(chunk => Buffer.from(chunk)), total);
  return bytes.toString('utf8');
}

export function requestAddress(request: Request) {
  return request.headers.get('x-real-ip')?.trim().slice(0, 64)
    || request.headers.get('cf-connecting-ip')?.trim().slice(0, 64)
    || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim().slice(0, 64)
    || 'unknown';
}
