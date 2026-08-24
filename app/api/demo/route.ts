import { NextResponse } from 'next/server';

const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'role', 'company', 'country'] as const;

function clean(value: unknown) {
  return typeof value === 'string' ? value.trim().slice(0, 200) : '';
}

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  if (!payload || typeof payload !== 'object') {
    return NextResponse.json({ error: 'Solicitud inválida.' }, { status: 400 });
  }

  const submission = Object.fromEntries(
    requiredFields.map((field) => [field, clean((payload as Record<string, unknown>)[field])]),
  ) as Record<(typeof requiredFields)[number], string>;

  const missing = requiredFields.filter((field) => !submission[field]);
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submission.email);
  if (missing.length || !validEmail) {
    return NextResponse.json({ error: 'Completa correctamente los campos obligatorios.' }, { status: 422 });
  }

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const webhookToken = process.env.GOOGLE_SHEETS_WEBHOOK_TOKEN;
  if (!webhookUrl || !webhookToken) {
    console.error('ARGOS lead storage is not configured.');
    return NextResponse.json({ error: 'El registro de solicitudes aún no está configurado.' }, { status: 503 });
  }

  const leadId = crypto.randomUUID();
  const receivedAt = new Date().toISOString();

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        token: webhookToken,
        leadId,
        receivedAt,
        source: 'ARGOS Landing',
        ...submission,
      }),
      signal: AbortSignal.timeout(12_000),
    });

    const result = await response.json().catch(() => null) as { ok?: boolean; error?: string } | null;
    if (!response.ok || !result?.ok) {
      throw new Error(result?.error || `Google Sheets respondió con estado ${response.status}`);
    }

    console.info('ARGOS lead stored', { leadId, receivedAt });
    return NextResponse.json({ ok: true, leadId }, { status: 201 });
  } catch (error) {
    console.error('ARGOS lead could not be stored', {
      leadId,
      message: error instanceof Error ? error.message : 'Unknown error',
    });
    return NextResponse.json(
      { error: 'No pudimos registrar la solicitud. Inténtalo nuevamente.' },
      { status: 502 },
    );
  }
}
