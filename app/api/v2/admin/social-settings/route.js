import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/config/supabaseAdmin';

const BUCKET = 'admin-settings';
const FILE_PATH = 'social-config.json';

async function ensureBucket() {
    const { data: buckets } = await supabaseAdmin.storage.listBuckets();
    if (!buckets || !buckets.find(b => b.name === BUCKET)) {
        await supabaseAdmin.storage.createBucket(BUCKET, { public: false });
    }
}

export async function GET() {
    try {
        await ensureBucket();
        const { data, error } = await supabaseAdmin.storage.from(BUCKET).download(FILE_PATH);
        let stored = {};
        if (!error && data) {
            const txt = await data.text();
            try {
                stored = JSON.parse(txt);
            } catch (_) {
                stored = {};
            }
        }

        const effectiveKey = (stored.geminiApiKey || process.env.GEMINI_API_KEY || '').trim();
        return NextResponse.json({
            status: 'success',
            hasKey: Boolean(effectiveKey),
            geminiApiKey: effectiveKey,
            preferredEngine: stored.preferredEngine || (effectiveKey ? 'gemini' : 'smart_bank'),
            updatedAt: stored.updatedAt || null
        }, {
            headers: { 'Cache-Control': 'no-store, max-age=0' }
        });
    } catch (error) {
        console.error('GET social-settings error:', error);
        return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        await ensureBucket();

        // Leer configuración previa para no pisar campos no enviados
        let current = {};
        const { data: existing } = await supabaseAdmin.storage.from(BUCKET).download(FILE_PATH);
        if (existing) {
            try {
                current = JSON.parse(await existing.text());
            } catch (_) {
                current = {};
            }
        }

        const nextConfig = {
            ...current,
            ...(body.geminiApiKey !== undefined ? { geminiApiKey: String(body.geminiApiKey).trim() } : {}),
            ...(body.preferredEngine !== undefined ? { preferredEngine: body.preferredEngine } : {}),
            updatedAt: new Date().toISOString()
        };

        const payload = Buffer.from(JSON.stringify(nextConfig), 'utf8');
        const { error: upErr } = await supabaseAdmin.storage
            .from(BUCKET)
            .upload(FILE_PATH, payload, { contentType: 'application/json', upsert: true });

        if (upErr) throw upErr;

        return NextResponse.json({
            status: 'success',
            hasKey: Boolean(nextConfig.geminiApiKey),
            preferredEngine: nextConfig.preferredEngine || 'smart_bank'
        });
    } catch (error) {
        console.error('POST social-settings error:', error);
        return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
    }
}
