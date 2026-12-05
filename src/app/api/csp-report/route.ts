import { NextRequest, NextResponse } from 'next/server';

// Receives Content-Security-Policy-Report-Only violation reports and logs a compact summary
// (visible in Vercel function logs). Nothing is stored; malformed bodies are ignored.
const MAX_BODY_BYTES = 16 * 1024;

interface LegacyCspReport {
  'csp-report'?: Record<string, unknown>;
}

interface ReportingApiEntry {
  type?: string;
  body?: Record<string, unknown>;
}

function summarize(report: Record<string, unknown>) {
  const pick = (...keys: string[]) => {
    for (const key of keys) {
      const value = report[key];
      if (typeof value === 'string' && value) return value.slice(0, 300);
    }
    return '';
  };
  return {
    directive: pick('effective-directive', 'effectiveDirective', 'violated-directive'),
    blocked: pick('blocked-uri', 'blockedURL'),
    page: pick('document-uri', 'documentURL'),
    source: pick('source-file', 'sourceFile'),
  };
}

export async function POST(request: NextRequest) {
  try {
    const length = Number(request.headers.get('content-length') || '0');
    if (length > MAX_BODY_BYTES) return new NextResponse(null, { status: 204 });

    const text = await request.text();
    if (!text || text.length > MAX_BODY_BYTES) return new NextResponse(null, { status: 204 });

    const parsed: unknown = JSON.parse(text);
    const reports: Record<string, unknown>[] = [];

    if (Array.isArray(parsed)) {
      for (const entry of parsed as ReportingApiEntry[]) {
        if (entry?.type === 'csp-violation' && entry.body) reports.push(entry.body);
      }
    } else if (parsed && typeof parsed === 'object' && (parsed as LegacyCspReport)['csp-report']) {
      reports.push((parsed as LegacyCspReport)['csp-report'] as Record<string, unknown>);
    }

    for (const report of reports.slice(0, 5)) {
      console.warn('[csp-report-only]', JSON.stringify(summarize(report)));
    }
  } catch {
    // ignore malformed reports
  }
  return new NextResponse(null, { status: 204 });
}
