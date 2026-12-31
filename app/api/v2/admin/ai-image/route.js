import { NextResponse } from 'next/server';

export const maxDuration = 60;

export async function POST(request) {
    try {
        const { prompt, width = 864, height = 1080, seed } = await request.json();
        if (!prompt) {
            return NextResponse.json({ status: 'error', message: 'Prompt requerido' }, { status: 400 });
        }

        const cleanSeed = seed || Math.floor(Math.random() * 999999);
        const encodedPrompt = encodeURIComponent(
            `${prompt}, artistic studio quality, clean composition, no text, no watermark, no letters`
        );

        const urlsToTry = [
            `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&nologo=true&model=flux&seed=${cleanSeed}`,
            `https://pollinations.ai/p/${encodedPrompt}?width=${width}&height=${height}&nologo=true&seed=${cleanSeed}`
        ];

        let lastStatus = 500;
        for (const targetUrl of urlsToTry) {
            try {
                const res = await fetch(targetUrl, {
                    headers: {
                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
                        'Accept': 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
                        'Referer': 'https://roosterespacio.vercel.app/'
                    }
                });
                lastStatus = res.status;
                if (res.ok) {
                    const mime = res.headers.get('content-type') || 'image/jpeg';
                    const arrayBuf = await res.arrayBuffer();
                    if (arrayBuf.byteLength > 1000) {
                        const base64 = Buffer.from(arrayBuf).toString('base64');
                        return NextResponse.json({
                            status: 'success',
                            dataUrl: `data:${mime};base64,${base64}`,
                            engine: 'Flux Art IA'
                        });
                    }
                }
            } catch (_) {
                // Intentar siguiente endpoint
            }
        }

        return NextResponse.json({
            status: 'error',
            message: `El servidor gratuito de imágenes está ocupado en este instante (HTTP ${lastStatus}). Probá nuevamente en unos segundos.`
        }, { status: 502 });
    } catch (error) {
        return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
    }
}
