'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
    Sparkles, Calendar, Wand2, Download, Plus, Trash2, Copy,
    Type, Image as ImageIcon, RotateCcw, Layers, PenTool, Eraser,
    ChevronLeft, ChevronRight, Check, ArrowUp, ArrowDown, Scissors, AlignLeft, AlignCenter, AlignRight
} from 'lucide-react';

// ============================================================================
// CONSTANTES DE FORMATOS Y TEMAS ROOSTER
// ============================================================================
const FORMATS = {
    story: { id: 'story', label: '📱 Historia (1080×1920)', width: 1080, height: 1920 },
    feed: { id: 'feed', label: '🖼️ Feed Vertical (1080×1350)', width: 1080, height: 1350 },
    square: { id: 'square', label: '🟦 Feed Cuadrado (1080×1080)', width: 1080, height: 1080 },
    carousel: { id: 'carousel', label: '📑 Carrusel (1080×1350)', width: 1080, height: 1350 }
};

const THEMES = {
    classic: {
        id: 'classic',
        name: '🐓 Rooster Clásico',
        bg1: '#0D213F',
        bg2: '#071120',
        primaryText: '#FFFFFF',
        accentText: '#FFD500',
        patternColor: 'rgba(59, 130, 246, 0.18)',
        accentLineColor: 'rgba(255, 213, 0, 0.42)',
        defaultDesign: 'waves',
        tornFooter: false
    },
    royal: {
        id: 'royal',
        name: '🔷 Azul Intenso',
        bg1: '#0E2D6E',
        bg2: '#050F2A',
        primaryText: '#FFFFFF',
        accentText: '#FFEE00',
        patternColor: 'rgba(96, 165, 250, 0.22)',
        accentLineColor: 'rgba(255, 238, 0, 0.45)',
        defaultDesign: 'strokes',
        tornFooter: false
    },
    ceramic: {
        id: 'ceramic',
        name: '🏺 Cerámica Oscuro',
        bg1: '#1A1715',
        bg2: '#080707',
        primaryText: '#FFFFFF',
        accentText: '#FFD500',
        patternColor: 'rgba(180, 118, 74, 0.22)',
        accentLineColor: 'rgba(255, 213, 0, 0.38)',
        defaultDesign: 'frame',
        tornFooter: false
    },
    ceramic_clay: {
        id: 'ceramic_clay',
        name: '🏺 Cerámica Terracota',
        bg1: '#3B2316',
        bg2: '#170D08',
        primaryText: '#FFF8F0',
        accentText: '#FFD500',
        patternColor: 'rgba(226, 155, 105, 0.20)',
        accentLineColor: 'rgba(255, 213, 0, 0.42)',
        defaultDesign: 'sketch',
        tornFooter: false
    },
    editorial: {
        id: 'editorial',
        name: '🖼️ Foto + Papel Rasgado',
        bg1: '#0B2149',
        bg2: '#07142E',
        primaryText: '#FFE600',
        accentText: '#FFFFFF',
        patternColor: 'rgba(59, 130, 246, 0.18)',
        accentLineColor: 'rgba(255, 213, 0, 0.40)',
        defaultDesign: 'waves',
        tornFooter: true
    },
    yellow: {
        id: 'yellow',
        name: '⚡ Impacto Amarillo',
        bg1: '#FFD500',
        bg2: '#E2B800',
        primaryText: '#0A1929',
        accentText: '#FFFFFF',
        patternColor: 'rgba(10, 25, 41, 0.12)',
        accentLineColor: 'rgba(10, 25, 41, 0.38)',
        defaultDesign: 'frame',
        tornFooter: false
    }
};

const BG_DESIGNS = [
    { id: 'waves', name: '🌊 1. Ondas Fluidas', shortName: 'Ondas Fluidas' },
    { id: 'frame', name: '🖼️ 2. Marco Editorial', shortName: 'Marco Editorial' },
    { id: 'strokes', name: '🖌️ 3. Pinceladas Artísticas', shortName: 'Pinceladas' },
    { id: 'sketch', name: '📐 4. Boceto & Líneas', shortName: 'Boceto Técnico' },
    { id: 'clean', name: '✨ Liso Minimalista', shortName: 'Liso' }
];

const ROTATING_DESIGNS = ['waves', 'frame', 'strokes', 'sketch'];

const FONT_OPTIONS = [
    { label: 'Bebas Neue (Titulares Rooster)', value: 'Bebas Neue' },
    { label: 'Raleway (Fina estilo Lane)', value: 'Raleway' },
    { label: 'Montserrat (Moderna / Cuerpo)', value: 'Montserrat' },
    { label: 'Playfair Display (Clásica / Serif)', value: 'Playfair Display' }
];

let uidCounter = 1;
const makeId = (prefix = 'el') => `${prefix}_${Date.now()}_${uidCounter++}`;

// Genera bordes de papel rasgado determinísticos para una placa
function generateTornPoints(width, yBase, seed = 1) {
    const pts = [];
    const step = 24;
    let s = seed * 9301 + 49297;
    for (let x = 0; x <= width + step; x += step) {
        s = (s * 9301 + 49297) % 233280;
        const rnd = s / 233280;
        const jitter = (rnd - 0.5) * 22;
        pts.push({ x: Math.min(x, width), y: yBase + jitter });
    }
    return pts;
}

// ============================================================================
// GENERADOR DE PLACAS A PARTIR DE DATOS DEL PLANIFICADOR O PLANTILLAS
// ============================================================================
function buildSlideFromSpec(spec, formatKey = 'feed', themeKey = 'classic', slideIndex = 0, totalSlides = 1, forcedDesign = null) {
    const fmt = FORMATS[formatKey] || FORMATS.feed;
    const thm = THEMES[themeKey] || THEMES.classic;
    const W = fmt.width;
    const H = fmt.height;
    const isStory = H > 1500;
    const chosenDesign = forcedDesign || thm.defaultDesign || 'waves';

    const elements = [];

    // Badge superior opcional
    if (spec.badge) {
        elements.push({
            id: makeId('txt'),
            type: 'text',
            text: spec.badge,
            x: W / 2,
            y: isStory ? 280 : 170,
            fontFamily: 'Montserrat',
            fontSize: isStory ? 34 : 28,
            fontWeight: '800',
            lineHeight: 1.2,
            align: 'center',
            color: thm.id === 'yellow' ? '#FFFFFF' : '#0A1929',
            accentColor: '#FFFFFF',
            uppercase: true,
            maxWidth: W * 0.8,
            rotation: 0,
            brushBg: true,
            brushColor: thm.id === 'yellow' ? '#0A1929' : '#FFD500',
            glow: false
        });
    }

    // Placa final tipo "Si te gustó la publicación..."
    if (spec.isOutro) {
        elements.push({
            id: makeId('brush'),
            type: 'brush',
            x: W / 2,
            y: H * 0.40,
            width: W * 0.84,
            height: isStory ? 440 : 380,
            color: '#103478',
            rotation: 0,
            opacity: 0.85
        });

        elements.push({
            id: makeId('txt'),
            type: 'text',
            text: spec.subtext || 'Si te gustó la publicación\ndanos una mano y\nayudanos compartiendo o\ndándole me gusta, comentando o\nguardando este posteo!',
            x: W / 2,
            y: H * 0.40,
            fontFamily: 'Raleway',
            fontSize: isStory ? 52 : 46,
            fontWeight: '400',
            lineHeight: 1.32,
            align: 'center',
            color: '#FFE853',
            accentColor: '#FFFFFF',
            uppercase: false,
            maxWidth: W * 0.78,
            rotation: 0,
            brushBg: false,
            glow: false
        });

        if (spec.showSocialIcons !== false) {
            elements.push({
                id: makeId('icons'),
                type: 'social_icons',
                x: W / 2,
                y: H * 0.67,
                width: 680,
                height: 110,
                color: '#FFEE33',
                rotation: 0
            });
        }
    } else {
        // Titular Principal (Bebas Neue con palabras *amarillas*)
        const lineCount = (spec.headline || '').split('\n').length;
        const autoFontSize = isStory
            ? (lineCount > 5 ? 116 : 134)
            : (lineCount > 5 ? 96 : (lineCount > 3 ? 112 : 126));

        elements.push({
            id: makeId('txt'),
            type: 'text',
            text: spec.headline || 'TU *PRÓXIMO*\nGRAN *DIBUJO*\nEMPIEZA HOY',
            x: W / 2,
            y: spec.subtext ? (H * 0.44) : (H * 0.47),
            fontFamily: 'Bebas Neue',
            fontSize: autoFontSize,
            fontWeight: '400',
            lineHeight: 1.04,
            align: 'center',
            color: thm.primaryText,
            accentColor: thm.accentText,
            uppercase: true,
            maxWidth: W * 0.86,
            rotation: 0,
            brushBg: false,
            brushColor: '#103478',
            glow: false
        });

        // Subtexto secundario opcional
        if (spec.subtext) {
            elements.push({
                id: makeId('txt'),
                type: 'text',
                text: spec.subtext,
                x: W / 2,
                y: isStory ? H * 0.71 : H * 0.72,
                fontFamily: 'Raleway',
                fontSize: isStory ? 44 : 38,
                fontWeight: '400',
                lineHeight: 1.35,
                align: 'center',
                color: '#E5E7EB',
                accentColor: '#FFD500',
                uppercase: false,
                maxWidth: W * 0.80,
                rotation: 0,
                brushBg: false,
                glow: false
            });
        }
    }

    // Numerador de carrusel sutil si tiene varias placas
    if (totalSlides > 1 && !spec.isOutro) {
        elements.push({
            id: makeId('txt'),
            type: 'text',
            text: `${slideIndex + 1}/${totalSlides}`,
            x: W - 95,
            y: 80,
            fontFamily: 'Bebas Neue',
            fontSize: 42,
            fontWeight: '400',
            lineHeight: 1,
            align: 'center',
            color: 'rgba(255, 213, 0, 0.75)',
            accentColor: '#FFFFFF',
            uppercase: true,
            maxWidth: 180,
            rotation: 0,
            brushBg: false,
            glow: false
        });
    }

    // Logo oficial PNG transparente abajo
    if (spec.showLogo !== false) {
        elements.push({
            id: makeId('img'),
            type: 'image',
            src: '/images/rooster-logo-transparent.png',
            label: 'Logo Rooster PNG',
            x: W / 2,
            y: isStory ? H - 200 : H - 140,
            width: isStory ? 340 : 300,
            height: isStory ? 198 : 175,
            rotation: 0,
            opacity: 1,
            whiteBorder: false
        });
    }

    return {
        id: makeId('slide'),
        themeId: thm.id,
        bg1: thm.bg1,
        bg2: thm.bg2,
        patternColor: thm.patternColor,
        accentLineColor: thm.accentLineColor,
        bgDesign: chosenDesign,
        tornFooter: thm.tornFooter,
        tornY: Math.round(H * 0.68),
        elements,
        strokes: [] // Trazos dibujados con tableta gráfica o mouse
    };
}

export default function SocialMediaTab() {
    // Sub-pestaña principal: 'planner' | 'editor'
    const [subTab, setSubTab] = useState('planner');

    // ========================================================================
    // ESTADOS DEL PLANIFICADOR SEMANAL
    // ========================================================================
    const [engineMode, setEngineMode] = useState('smart_bank'); // 'smart_bank' | 'gemini'
    const [contentStyle, setContentStyle] = useState('pure_value'); // 'pure_value' | 'balanced'
    const [plannerBgMode, setPlannerBgMode] = useState('alternate'); // 'alternate' | 'waves' | 'frame' | 'strokes' | 'sketch'
    const [geminiKey, setGeminiKey] = useState('');
    const [keyMemorized, setKeyMemorized] = useState(false);
    const [isSavingKey, setIsSavingKey] = useState(false);
    const [showKeyInput, setShowKeyInput] = useState(false);
    const [weekFocus, setWeekFocus] = useState('');
    const [weekSeed, setWeekSeed] = useState(0);
    const [loadingPlan, setLoadingPlan] = useState(false);
    const [loadingStep, setLoadingStep] = useState('');
    const [weekPlan, setWeekPlan] = useState(null);
    const [selectedDayIdx, setSelectedDayIdx] = useState(0);
    const [copiedCaptionIdx, setCopiedCaptionIdx] = useState(null);

    // ========================================================================
    // ESTADOS DEL MINI EDITOR VISUAL
    // ========================================================================
    const [formatKey, setFormatKey] = useState('story'); // 'story' | 'feed' | 'square' | 'carousel'
    const [slides, setSlides] = useState(() => [
        buildSlideFromSpec(
            {
                headline: 'LA VIDA *NO*\nES COMO TE LA\n*PINTAN*\nSINO COMO\n*VOS* LA\nDIBUJES!',
                showLogo: true
            },
            'story',
            'classic',
            0,
            1
        )
    ]);
    const [activeSlideIdx, setActiveSlideIdx] = useState(0);
    const [selectedElId, setSelectedElId] = useState(null);
    const [toolMode, setToolMode] = useState('select'); // 'select' | 'draw' | 'erase'
    const [brushColor, setBrushColor] = useState('#FFD500');
    const [brushSize, setBrushSize] = useState(8);
    const [activeCaption, setActiveCaption] = useState('');
    const [fontsLoaded, setFontsLoaded] = useState(false);
    const [isExporting, setIsExporting] = useState(false);

    // Estados de eliminación de fondo inteligente para imágenes
    const [bgTolerance, setBgTolerance] = useState(38);
    const [bgTargetColor, setBgTargetColor] = useState('#ffffff');

    // Estados para Generación de Imágenes con Google IA en el Mini Editor
    const [showAiImagePanel, setShowAiImagePanel] = useState(false);
    const [aiImagePrompt, setAiImagePrompt] = useState('');
    const [aiImagePlacement, setAiImagePlacement] = useState('background'); // 'background' | 'layer'
    const [isGeneratingAiImage, setIsGeneratingAiImage] = useState(false);
    const [aiImageStatus, setAiImageStatus] = useState('');

    // Referencias para Canvas e imágenes cargadas en memoria
    const canvasRef = useRef(null);
    const fileInputRef = useRef(null);
    const imageCacheRef = useRef({});
    const elementBoundsRef = useRef({}); // Guarda bounding boxes para selección/drag/rotate/scale
    const dragStateRef = useRef(null);
    const currentStrokeRef = useRef(null);
    const layerClipboardRef = useRef(null); // { element, wasCut, pasteCount }
    const undoStackRef = useRef([]);
    const lastPasteHandledRef = useRef(0);
    const [hasClipboardLayer, setHasClipboardLayer] = useState(false);
    const [shortcutToast, setShortcutToast] = useState('');

    const showToast = useCallback((msg) => {
        setShortcutToast(msg);
        setTimeout(() => {
            setShortcutToast(prev => (prev === msg ? '' : prev));
        }, 2600);
    }, []);

    const currentFormat = FORMATS[formatKey] || FORMATS.feed;
    const activeSlide = slides[activeSlideIdx] || slides[0];
    const selectedElement = activeSlide?.elements.find(e => e.id === selectedElId) || null;

    // Guardar clave y motor preferido permanentemente en Supabase + navegador
    const persistSocialSettings = useCallback(async (keyToSave, engineToSave) => {
        const clean = (keyToSave || '').trim();
        if (typeof window !== 'undefined' && clean) {
            localStorage.setItem('rooster_gemini_api_key', clean);
        }
        try {
            setIsSavingKey(true);
            const res = await fetch('/api/v2/admin/social-settings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...(keyToSave !== undefined ? { geminiApiKey: clean } : {}),
                    ...(engineToSave !== undefined ? { preferredEngine: engineToSave } : {})
                })
            });
            const data = await res.json();
            if (data.status === 'success') {
                setKeyMemorized(Boolean(data.hasKey));
                if (clean) setShowKeyInput(false);
            }
        } catch (err) {
            console.error('Error guardando configuración social:', err);
        } finally {
            setIsSavingKey(false);
        }
    }, []);

    // Cargar clave memorizada en Supabase (compartida entre dominios y dispositivos) + esperar fuentes Google
    useEffect(() => {
        let localKey = '';
        if (typeof window !== 'undefined') {
            localKey = (localStorage.getItem('rooster_gemini_api_key') || '').trim();
            if (localKey) setGeminiKey(localKey);

            if (document.fonts && document.fonts.ready) {
                document.fonts.ready.then(() => {
                    setFontsLoaded(true);
                });
            } else {
                setFontsLoaded(true);
            }
        }

        // Sincronizar con la bóveda privada en Supabase para no volver a pedirla nunca más
        (async () => {
            try {
                const res = await fetch('/api/v2/admin/social-settings', { cache: 'no-store' });
                const data = await res.json();
                if (data.status === 'success') {
                    if (data.hasKey && data.geminiApiKey) {
                        setGeminiKey(data.geminiApiKey);
                        setKeyMemorized(true);
                        setShowKeyInput(false);
                        if (data.preferredEngine) setEngineMode(data.preferredEngine);
                        if (typeof window !== 'undefined') {
                            localStorage.setItem('rooster_gemini_api_key', data.geminiApiKey);
                        }
                    } else if (localKey) {
                        // Si ya estaba en este navegador pero aún no en el servidor, memorizarla automáticamente
                        await persistSocialSettings(localKey, 'gemini');
                    }
                }
            } catch (_) {
                // Ignorar error de red inicial
            }
        })();
    }, [persistSocialSettings]);

    // Generar una primera semana por defecto al abrir si está vacía
    useEffect(() => {
        if (!weekPlan) {
            handleGenerateWeek(0, 'smart_bank');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Soporte completo para Atajos de Windows (Ctrl+C, Ctrl+X, Ctrl+V, Ctrl+Z, Ctrl+D, Supr) y pegado de imágenes externas
    useEffect(() => {
        if (subTab !== 'editor') return;

        const isTypingInField = () => {
            const el = document.activeElement;
            if (!el) return false;
            const tag = el.tagName;
            return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
        };

        const onPaste = (e) => {
            if (isTypingInField()) return;
            const items = e.clipboardData?.items;
            if (items) {
                for (const item of items) {
                    if (item.type.startsWith('image/')) {
                        const file = item.getAsFile();
                        if (file) {
                            lastPasteHandledRef.current = Date.now();
                            e.preventDefault();
                            handleImageFile(file);
                            showToast('🖼️ Imagen externa pegada desde el portapapeles');
                            return;
                        }
                    }
                }
            }

            // Si no había imagen nueva externa en Windows, pegar la capa copiada/cortada de Rooster arriba de todo
            if (layerClipboardRef.current) {
                lastPasteHandledRef.current = Date.now();
                e.preventDefault();
                pasteClipboardLayer();
            }
        };

        const onKeyDown = (e) => {
            if (isTypingInField()) return;
            const key = (e.key || '').toLowerCase();
            const isMod = e.ctrlKey || e.metaKey;

            if (isMod && key === 'c') {
                if (selectedElId) {
                    e.preventDefault();
                    copySelectedLayer();
                }
            } else if (isMod && key === 'x') {
                if (selectedElId) {
                    e.preventDefault();
                    cutSelectedLayer();
                }
            } else if (isMod && key === 'v') {
                // Damos 45ms para que el evento nativo 'paste' verifique si hay una captura externa en Windows;
                // si no disparó 'paste', pegamos directamente la capa interna de Rooster.
                const triggerTime = Date.now();
                setTimeout(() => {
                    if (Date.now() - lastPasteHandledRef.current > 80 && lastPasteHandledRef.current < triggerTime && layerClipboardRef.current) {
                        pasteClipboardLayer();
                    }
                }, 45);
            } else if (isMod && key === 'd') {
                if (selectedElId) {
                    e.preventDefault();
                    duplicateSelectedLayer();
                }
            } else if (isMod && key === 'z') {
                e.preventDefault();
                undoLastAction();
            } else if (e.key === 'Delete' || e.key === 'Backspace') {
                if (selectedElId) {
                    e.preventDefault();
                    deleteSelectedLayer();
                }
            }
        };

        window.addEventListener('paste', onPaste);
        window.addEventListener('keydown', onKeyDown);
        return () => {
            window.removeEventListener('paste', onPaste);
            window.removeEventListener('keydown', onKeyDown);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [subTab, activeSlideIdx, formatKey, selectedElId, activeSlide]);

    // ========================================================================
    // GENERACIÓN DIRECTA CON GEMINI DESDE EL NAVEGADOR (Rápida y sin límite de 10s de Vercel)
    // ========================================================================
    const generateDirectlyWithGeminiBrowser = async (cleanKey, focusText, editStyle = 'pure_value') => {
        setLoadingStep('Detectando modelo rápido...');
        const listRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(cleanKey)}`);
        const listData = await listRes.json();
        if (!listRes.ok) {
            throw new Error(listData?.error?.message || `API Key inválida (HTTP ${listRes.status})`);
        }

        const excluded = /tts|image|imagen|veo|embedding|aqa|audio|live|robotics|computer-use|bisheng|gemma|thinking-exp/i;
        const candidates = (listData?.models || [])
            .filter(m => (m?.name || '').startsWith('models/gemini-') && (m?.supportedGenerationMethods || []).includes('generateContent') && !excluded.test(m.name))
            .map(m => m.name.replace(/^models\//, ''));

        // Priorizar modelos Flash / Flash-Lite modernos por velocidad
        const scoreFast = (id) => {
            const lower = id.toLowerCase();
            let s = 0;
            const vm = lower.match(/gemini-(\d+(?:\.\d+)?)/);
            if (vm) s += parseFloat(vm[1]) * 100;
            else if (lower.includes('latest')) s += 280;
            if (lower.includes('flash') && !lower.includes('lite')) s += 60;
            else if (lower.includes('flash-lite')) s += 55;
            else if (lower.includes('pro')) s += 10;
            if (!lower.includes('exp')) s += 10;
            return s;
        };
        candidates.sort((a, b) => scoreFast(b) - scoreFast(a));
        const modelsToTry = candidates.length > 0 ? candidates.slice(0, 4) : ['gemini-flash-latest', 'gemini-2.5-flash'];

        const editorialRule = editStyle === 'pure_value'
            ? `REGLA EDITORIAL ESTRICTA (100% VALOR ORGÁNICO - CERO VENTA):
- NO invites a sumarse a talleres, NO vendas cursos ni menciones a Rooster en los titulares.
- Los 7 días deben entregar INFORMACIÓN DE CALIDAD ORGÁNICA, EDUCATIVA Y TÉCNICA REAL que un apasionado del dibujo, anatomía, entintado, teoría del color, manga/cómic, cerámica, animación 2D o historia del arte quiera GUARDAR y COMPARTIR por su utilidad pura (ej: proporciones reales, por qué no sombrear con negro, valor de línea, graduación de lápices y gramaje de papel, física del horno cerámico y punto cuero, principios de animación, curiosidades de grandes maestros, psicología del progreso artístico).`
            : `REGLA EDITORIAL (85% VALOR ORGÁNICO PURO / 15% DIFUSIÓN SUAVE):
- 6 de los 7 días deben ser 100% información educativa, técnica o cultural orgánica de alto valor SIN vender ni invitar a cursos.
- Solo 1 día puede invitar amablemente a conocer los talleres de Rooster o la app RoosterDraw.`;

        const prompt = `Sos un divulgador experto de artes visuales, dibujo, manga/historieta, animación 2D y cerámica en Argentina.
${editorialRule}
Estilo visual en placas: Titulares concretos en MAYÚSCULAS (Bebas Neue) resaltando 1 a 3 palabras clave entre asteriscos, ej: "EL *NEGRO PURO* APAGA TUS *SOMBRAS*". Tono argentino cercano ("vos", "probá", "guardá"). Evitá frases vacías; da datos técnicos reales y accionables.
${focusText ? `TEMÁTICA ESPECÍFICA DE ESTA SEMANA: "${focusText}"` : 'TEMÁTICA: Variedad rica y profunda entre técnicas de dibujo/anatomía, luz y color, narrativa manga/cómic, secretos de cerámica y cultura artística.'}

Devolvé ÚNICAMENTE JSON válido para los 7 días (Lunes a Domingo):
{
  "weekSummary": "Resumen corto de 1 oración sobre los temas educativos de la semana",
  "days": [
    {
      "day": "Lunes",
      "strategyRole": "Valor educativo guardable",
      "post": {
        "category": "ANATOMÍA | COLOR | CERÁMICA | ENTINTADO | CULTURA | ANIMACIÓN | MANGA",
        "title": "Título concreto del tema",
        "recommendedFormat": "carousel",
        "theme": "classic",
        "slides": [
          { "badge": "OPCIONAL", "headline": "TITULAR CORTO CON *DESTACADOS*", "subtext": "Explicación técnica concreta (máx 115 caract.)", "showLogo": true, "isOutro": false, "showSocialIcons": false }
        ],
        "caption": "Explicación orgánica valiosa + pregunta abierta para comentarios",
        "hashtags": "#Dibujo #Arte #TipsDeDibujo ..."
      },
      "stories": [
        { "type": "Trivia | Ejercicio 3 min | Curiosidad | Encuesta", "text": "Idea orgánica de historia", "slideHeadline": "TITULAR CORTO CON *ASTERISCOS*" }
      ]
    }
  ]
}
Reglas: 7 días exactos. 3 stories breves por día. Si recommendedFormat es "carousel", 4 o 5 slides (el último con "isOutro": true, "showSocialIcons": true, "showLogo": true invitando a guardar/compartir si les sirvió). Si es "feed", 1 slide. Si trata de Cerámica poné "theme": "ceramic", sino "classic".`;

        let lastErr = null;
        for (const model of modelsToTry) {
            setLoadingStep(`Redactando 7 días (${model})...`);
            for (const variant of ['fast_json', 'plain_json', 'plain']) {
                try {
                    const generationConfig = { temperature: 0.8 };
                    if (variant === 'fast_json') {
                        generationConfig.responseMimeType = 'application/json';
                        generationConfig.thinkingConfig = { thinkingBudget: 0 };
                    } else if (variant === 'plain_json') {
                        generationConfig.responseMimeType = 'application/json';
                    }

                    const gRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(cleanKey)}`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            contents: [{ parts: [{ text: prompt }] }],
                            generationConfig
                        })
                    });

                    const gData = await gRes.json();
                    if (!gRes.ok) {
                        const msg = gData?.error?.message || `HTTP ${gRes.status}`;
                        if (variant !== 'plain' && gRes.status === 400 && /thinking|mime|json|generationConfig|Unknown name/i.test(msg)) {
                            continue;
                        }
                        lastErr = `${msg} (${model})`;
                        break;
                    }

                    const rawText = (gData?.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('\n').trim();
                    if (!rawText) {
                        lastErr = `Respuesta vacía (${model})`;
                        break;
                    }

                    let cleaned = rawText.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
                    const fb = cleaned.indexOf('{');
                    const lb = cleaned.lastIndexOf('}');
                    if (fb !== -1 && lb > fb) cleaned = cleaned.slice(fb, lb + 1);
                    const parsed = JSON.parse(cleaned);

                    if (parsed && Array.isArray(parsed.days) && parsed.days.length > 0) {
                        return {
                            source: 'gemini',
                            modelUsed: model,
                            weekSummary: parsed.weekSummary || `Planificación creada con Gemini IA (${model}).`,
                            days: parsed.days
                        };
                    }
                } catch (e) {
                    lastErr = `${e.message} (${model})`;
                    if (variant === 'plain') break;
                }
            }
        }
        throw new Error(lastErr || 'No se pudo completar la generación con Gemini IA');
    };

    // ========================================================================
    // LÓGICA DEL PLANIFICADOR SEMANAL
    // ========================================================================
    const handleGenerateWeek = async (overrideSeed = null, overrideMode = null) => {
        const useMode = overrideMode || engineMode;
        const nextSeed = overrideSeed !== null ? overrideSeed : weekSeed;
        setLoadingPlan(true);
        setLoadingStep('');

        try {
            const cleanKey = (geminiKey || '').trim();
            if (cleanKey) {
                persistSocialSettings(cleanKey, useMode);
            }

            // Si eligió Gemini IA y tiene su clave en el navegador, llamamos directo a Google desde el navegador:
            // es mucho más rápido (desactiva thinking innecesario) y evita el corte de 10 segundos de Vercel Hobby.
            if (useMode === 'gemini' && cleanKey) {
                const directPlan = await generateDirectlyWithGeminiBrowser(cleanKey, weekFocus, contentStyle);
                setWeekPlan(directPlan);
                setSelectedDayIdx(0);
                return;
            }

            setLoadingStep('Armando planificación...');
            const res = await fetch('/api/v2/admin/social-planner', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    mode: useMode,
                    focus: weekFocus,
                    customApiKey: cleanKey,
                    seed: nextSeed,
                    contentStyle
                })
            });

            const rawBody = await res.text();
            let data;
            try {
                data = JSON.parse(rawBody);
            } catch (_) {
                throw new Error('El servidor tardó demasiado en responder. Si estás usando Gemini IA, verificá que tu API Key esté pegada en "Configurar API Key Gratuita" y recargá con Ctrl+F5.');
            }

            if (data.status === 'missing_key') {
                setShowKeyInput(true);
                alert(data.message);
                return;
            }
            if (data.status !== 'success') {
                throw new Error(data.message || 'Error al generar la semana');
            }

            setWeekPlan(data.plan);
            setSelectedDayIdx(0);
        } catch (err) {
            alert(err.message);
        } finally {
            setLoadingPlan(false);
            setLoadingStep('');
        }
    };

    const getDesignForDay = (dayIdx = 0) => {
        if (plannerBgMode !== 'alternate') return plannerBgMode;
        return ROTATING_DESIGNS[(dayIdx + weekSeed) % ROTATING_DESIGNS.length];
    };

    const loadPostIntoEditor = (post, forceFormat = null, dayIdx = selectedDayIdx) => {
        const targetFmt = forceFormat || (post.recommendedFormat === 'carousel' ? 'carousel' : (post.recommendedFormat === 'story' ? 'story' : 'feed'));
        const isCeramica = post.theme === 'ceramic' || /cer[aá]m/i.test(`${post.category || ''} ${post.title || ''}`);
        const themeKey = isCeramica
            ? ((dayIdx + weekSeed) % 2 === 1 ? 'ceramic_clay' : 'ceramic')
            : (post.theme || ((dayIdx + weekSeed) % 3 === 1 ? 'royal' : 'classic'));

        const designKey = getDesignForDay(dayIdx);
        const rawSlides = Array.isArray(post.slides) && post.slides.length > 0
            ? post.slides
            : [{ headline: post.title || 'ROOSTER ESPACIO DE ARTE', showLogo: true }];

        const builtSlides = rawSlides.map((s, idx) =>
            buildSlideFromSpec(s, targetFmt, themeKey, idx, rawSlides.length, designKey)
        );

        setFormatKey(targetFmt);
        setSlides(builtSlides);
        setActiveSlideIdx(0);
        setSelectedElId(null);
        setToolMode('select');
        setActiveCaption(`${post.caption || ''}\n\n${post.hashtags || ''}`.trim());
        setSubTab('editor');
    };

    const loadStoryIdeaIntoEditor = (story, storyIdx = 0) => {
        const isCeramica = /cer[aá]m|barro/i.test(`${story.type || ''} ${story.text || ''} ${story.slideHeadline || ''}`);
        const themeKey = isCeramica ? 'ceramic' : 'classic';
        const designKey = plannerBgMode === 'alternate'
            ? ROTATING_DESIGNS[(selectedDayIdx + storyIdx + weekSeed) % ROTATING_DESIGNS.length]
            : plannerBgMode;

        const built = buildSlideFromSpec(
            {
                badge: story.type?.toUpperCase() || 'HISTORIA',
                headline: story.slideHeadline || 'HOY EN *ROOSTER*\nESPACIO DE *ARTE*',
                subtext: '',
                showLogo: true
            },
            'story',
            themeKey,
            0,
            1,
            designKey
        );
        setFormatKey('story');
        setSlides([built]);
        setActiveSlideIdx(0);
        setSelectedElId(null);
        setToolMode('select');
        setActiveCaption(story.text || '');
        setSubTab('editor');
    };

    // ========================================================================
    // PLANTILLAS RÁPIDAS AISLADAS (1 CLIC)
    // ========================================================================
    const applyQuickTemplate = (tplId) => {
        setToolMode('select');
        setSelectedElId(null);

        if (tplId === 'closed_notice') {
            const fmt = formatKey === 'carousel' ? 'story' : formatKey;
            const s = buildSlideFromSpec(
                {
                    badge: 'AVISO IMPORTANTE',
                    headline: 'HOY *NO ABRIMOS*\nEL TALLER POR\n*FERIADO*',
                    subtext: 'Nos reencontramos en los horarios habituales. ¡Buen descanso y a seguir dibujando!',
                    showLogo: true
                },
                fmt,
                'classic',
                0,
                1
            );
            setFormatKey(fmt);
            setSlides([s]);
            setActiveSlideIdx(0);
            setActiveCaption('📢 Aviso para nuestros alumnos: hoy el espacio permanecerá cerrado. ¡Nos vemos la próxima clase! 🎨');
        } else if (tplId === 'quote_rooster') {
            const fmt = formatKey === 'carousel' ? 'story' : formatKey;
            const s = buildSlideFromSpec(
                {
                    headline: 'DIBUJAR NO ES\n*COPIAR* LO QUE\nVES, ES TRADUCIR\nLO QUE *SENTÍS*',
                    showLogo: true
                },
                fmt,
                'classic',
                0,
                1
            );
            setFormatKey(fmt);
            setSlides([s]);
            setActiveSlideIdx(0);
        } else if (tplId === 'ceramic_dark') {
            const fmt = formatKey === 'carousel' ? 'story' : formatKey;
            const W = FORMATS[fmt].width;
            const H = FORMATS[fmt].height;
            const isStory = H > 1500;
            const s = {
                id: makeId('slide'),
                bg1: '#141312',
                bg2: '#060606',
                waves: false,
                tornFooter: false,
                tornY: Math.round(H * 0.68),
                strokes: [],
                elements: [
                    {
                        id: makeId('txt'),
                        type: 'text',
                        text: 'DE UN PEDAZO DE *BARRO*\nA ALGO *ÚNICO* QUE\nPODÉS *USAR* TODOS LOS\nDÍAS.',
                        x: W / 2,
                        y: isStory ? 340 : 250,
                        fontFamily: 'Bebas Neue',
                        fontSize: isStory ? 96 : 84,
                        fontWeight: '400',
                        lineHeight: 1.06,
                        align: 'center',
                        color: '#FFFFFF',
                        accentColor: '#FFD500',
                        uppercase: true,
                        maxWidth: W * 0.88,
                        rotation: 0,
                        brushBg: false,
                        glow: false
                    },
                    {
                        id: makeId('img'),
                        type: 'image',
                        src: '/images/rooster-logo-transparent.png',
                        label: 'Logo Rooster PNG',
                        x: W / 2,
                        y: H * 0.54,
                        width: 280,
                        height: 163,
                        rotation: 0,
                        opacity: 0.85,
                        whiteBorder: false
                    },
                    {
                        id: makeId('txt'),
                        type: 'text',
                        text: 'ESA ES LA *MAGIA* DE LA\n*CERÁMICA.*',
                        x: W / 2,
                        y: isStory ? H - 250 : H - 180,
                        fontFamily: 'Bebas Neue',
                        fontSize: isStory ? 102 : 88,
                        fontWeight: '400',
                        lineHeight: 1.06,
                        align: 'center',
                        color: '#FFFFFF',
                        accentColor: '#FFD500',
                        uppercase: true,
                        maxWidth: W * 0.88,
                        rotation: 0,
                        brushBg: false,
                        glow: false
                    }
                ]
            };
            setFormatKey(fmt);
            setSlides([s]);
            setActiveSlideIdx(0);
        } else if (tplId === 'editorial_photo') {
            const fmt = 'feed';
            const W = FORMATS.feed.width;
            const H = FORMATS.feed.height;
            const s = {
                id: makeId('slide'),
                bg1: '#0C2454',
                bg2: '#07142E',
                waves: true,
                tornFooter: true,
                tornY: 940,
                strokes: [],
                elements: [
                    {
                        id: makeId('txt'),
                        type: 'text',
                        text: 'DÍA DEL DIBUJANTE',
                        x: W / 2,
                        y: 145,
                        fontFamily: 'Bebas Neue',
                        fontSize: 118,
                        fontWeight: '400',
                        lineHeight: 1,
                        align: 'center',
                        color: '#FFEE00',
                        accentColor: '#FFFFFF',
                        uppercase: true,
                        maxWidth: W * 0.9,
                        rotation: 0,
                        brushBg: false,
                        glow: false
                    },
                    {
                        id: makeId('txt'),
                        type: 'text',
                        text: 'Subí una foto con el botón "Subir Foto" y acomodala en el centro.\nEste pie oscuro con borde de papel rasgado se dibuja encima o debajo según el orden.',
                        x: W / 2,
                        y: 1135,
                        fontFamily: 'Montserrat',
                        fontSize: 38,
                        fontWeight: '600',
                        lineHeight: 1.32,
                        align: 'center',
                        color: '#FFEE00',
                        accentColor: '#FFFFFF',
                        uppercase: false,
                        maxWidth: W * 0.9,
                        rotation: 0,
                        brushBg: false,
                        glow: false
                    },
                    {
                        id: makeId('img'),
                        type: 'image',
                        src: '/images/rooster-logo-transparent.png',
                        label: 'Logo Rooster PNG',
                        x: W - 180,
                        y: H - 90,
                        width: 220,
                        height: 128,
                        rotation: 0,
                        opacity: 1,
                        whiteBorder: false
                    }
                ]
            };
            setFormatKey('feed');
            setSlides([s]);
            setActiveSlideIdx(0);
        } else if (tplId === 'carousel_4') {
            const specs = [
                { badge: 'TIP ROOSTER', headline: '*3 CLAVES*\nPARA MEJORAR\nTU *TRAZO* HOY', subtext: 'Deslizá para verlas →', showLogo: true },
                { badge: 'CLAVE #1', headline: 'DIBUJÁ CON EL\n*HOMBRO*, NO SOLO\nCON LA *MUÑECA*', subtext: 'Así lográs líneas largas, fluidas y seguras sin trazos peludos.', showLogo: false },
                { badge: 'CLAVE #2', headline: 'CONSTRUÍ CON\n*FORMAS SIMPLES*\nPRIMERO', subtext: 'Esferas, cilindros y cajas en perspectiva antes de cualquier detalle.', showLogo: false },
                { isOutro: true, subtext: 'Si te gustó la publicación\ndanos una mano y\nayudanos compartiendo o\ndándole me gusta, comentando o\nguardando este posteo!', showSocialIcons: true, showLogo: true }
            ];
            setFormatKey('carousel');
            setSlides(specs.map((sp, idx) => buildSlideFromSpec(sp, 'carousel', 'classic', idx, specs.length)));
            setActiveSlideIdx(0);
        } else if (tplId === 'blank') {
            const W = currentFormat.width;
            const H = currentFormat.height;
            setSlides([{
                id: makeId('slide'),
                bg1: '#0A192F',
                bg2: '#071120',
                waves: true,
                tornFooter: false,
                tornY: Math.round(H * 0.7),
                strokes: [],
                elements: [
                    {
                        id: makeId('img'),
                        type: 'image',
                        src: '/images/rooster-logo-transparent.png',
                        label: 'Logo Rooster PNG',
                        x: W / 2,
                        y: H - 150,
                        width: 300,
                        height: 175,
                        rotation: 0,
                        opacity: 1,
                        whiteBorder: false
                    }
                ]
            }]);
            setActiveSlideIdx(0);
        }
    };

    // Cambio de dimensiones/formato reescalando proporcionalmente posiciones Y
    const handleFormatChange = (newFmtKey) => {
        const oldFmt = FORMATS[formatKey];
        const newFmt = FORMATS[newFmtKey];
        if (!newFmt) return;
        const ratioX = newFmt.width / oldFmt.width;
        const ratioY = newFmt.height / oldFmt.height;

        setSlides(prev => prev.map(sl => ({
            ...sl,
            tornY: Math.round((sl.tornY || oldFmt.height * 0.7) * ratioY),
            elements: sl.elements.map(el => ({
                ...el,
                x: Math.round(el.x * ratioX),
                y: Math.round(el.y * ratioY)
            }))
        })));
        setFormatKey(newFmtKey);
    };

    // ========================================================================
    // HELPER DE CARGA DE IMÁGENES EN MEMORIA PARA EL CANVAS
    // ========================================================================
    const getOrLoadImage = useCallback((src) => {
        if (!src) return null;
        const cached = imageCacheRef.current[src];
        if (cached && cached.complete && cached.naturalWidth > 0) {
            return cached;
        }
        if (!cached) {
            const img = new window.Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => {
                // Forzar re-render del canvas cuando termina de cargar
                setFontsLoaded(v => !v);
            };
            img.src = src;
            imageCacheRef.current[src] = img;
        }
        return null;
    }, []);

    // ========================================================================
    // MOTOR DE DIBUJO EN CANVAS HTML5 (1080px HD)
    // ========================================================================
    const drawSlideToCanvas = useCallback((ctx, slide, fmt, includeSelectionUI = true) => {
        if (!ctx || !slide) return;
        const W = fmt.width;
        const H = fmt.height;

        ctx.clearRect(0, 0, W, H);

        // 1. Fondo degradado (o Imagen de Fondo generada con IA / subida con oscurecimiento regulable)
        const grad = ctx.createRadialGradient(W * 0.5, H * 0.35, W * 0.08, W * 0.5, H * 0.5, H * 0.85);
        grad.addColorStop(0, slide.bg1 || '#0A192F');
        grad.addColorStop(1, slide.bg2 || '#071120');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        if (slide.bgImageSrc) {
            const bgImg = getOrLoadImage(slide.bgImageSrc);
            if (bgImg) {
                const imgRatio = bgImg.naturalWidth / bgImg.naturalHeight;
                const canvasRatio = W / H;
                let drawW = W, drawH = H, offsetX = 0, offsetY = 0;
                if (imgRatio > canvasRatio) {
                    drawH = H;
                    drawW = H * imgRatio;
                    offsetX = (W - drawW) / 2;
                } else {
                    drawW = W;
                    drawH = W / imgRatio;
                    offsetY = (H - drawH) / 2;
                }
                ctx.drawImage(bgImg, offsetX, offsetY, drawW, drawH);
                const dim = slide.bgImageDim !== undefined ? slide.bgImageDim : 0.58;
                ctx.fillStyle = `rgba(7, 15, 28, ${dim})`;
                ctx.fillRect(0, 0, W, H);
            }
        }

        // 2. DISEÑOS GRÁFICOS DE FONDO INTERCAMBIABLES (Respetando colores Rooster o Cerámica)
        const activeDesign = slide.bgDesign || (slide.waves ? 'waves' : 'clean');
        const isYellowBg = (slide.bg1 || '').toUpperCase() === '#FFD500';
        const isCeramicBg = /^#(141312|1A1715|3B2316|070707|080707)/i.test(slide.bg1 || '');
        const patColor = slide.patternColor || (isYellowBg ? 'rgba(10,25,41,0.12)' : (isCeramicBg ? 'rgba(194,128,82,0.22)' : 'rgba(59,130,246,0.18)'));
        const accColor = slide.accentLineColor || (isYellowBg ? 'rgba(10,25,41,0.38)' : 'rgba(255,213,0,0.40)');

        if (activeDesign === 'waves') {
            // Diseño 1: Ondas Fluidas Rooster (abajo + contra-onda sutil arriba)
            ctx.save();
            ctx.strokeStyle = patColor;
            ctx.lineWidth = 2.2;
            for (let i = 0; i < 16; i++) {
                const offset = i * 18;
                ctx.beginPath();
                ctx.moveTo(-40, H - 60 + offset * 0.4);
                ctx.bezierCurveTo(
                    W * 0.28, H * 0.70 + offset,
                    W * 0.65, H * 0.82 - offset * 0.6,
                    W + 40, H * 0.73 + offset * 0.5
                );
                ctx.stroke();
            }
            ctx.strokeStyle = accColor;
            ctx.lineWidth = 1.5;
            for (let j = 0; j < 6; j++) {
                const offTop = j * 20;
                ctx.beginPath();
                ctx.moveTo(W * 0.42, -20 + offTop * 0.3);
                ctx.bezierCurveTo(
                    W * 0.65, H * 0.12 - offTop * 0.4,
                    W * 0.85, H * 0.04 + offTop,
                    W + 30, H * 0.16 + offTop * 0.5
                );
                ctx.stroke();
            }
            ctx.restore();
        } else if (activeDesign === 'frame') {
            // Diseño 2: Marco Editorial & Esquinas de Galería
            ctx.save();
            const m = 46;
            const cut = 34;
            ctx.strokeStyle = accColor;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(m + cut, m);
            ctx.lineTo(W - m - cut, m);
            ctx.lineTo(W - m, m + cut);
            ctx.lineTo(W - m, H - m - cut);
            ctx.lineTo(W - m - cut, H - m);
            ctx.lineTo(m + cut, H - m);
            ctx.lineTo(m, H - m - cut);
            ctx.lineTo(m, m + cut);
            ctx.closePath();
            ctx.stroke();

            // Segundo marco interior ultra fino
            const m2 = 62;
            ctx.strokeStyle = patColor;
            ctx.lineWidth = 1.8;
            ctx.strokeRect(m2, m2, W - m2 * 2, H - m2 * 2);

            // Acentos angulares dorados en las 4 esquinas
            const cornerLen = 64;
            ctx.strokeStyle = isYellowBg ? '#0A1929' : '#FFD500';
            ctx.lineWidth = 5;
            // Arriba-Izq
            ctx.beginPath();
            ctx.moveTo(m, m + cut + cornerLen);
            ctx.lineTo(m, m + cut);
            ctx.lineTo(m + cut, m);
            ctx.lineTo(m + cut + cornerLen, m);
            ctx.stroke();
            // Abajo-Der
            ctx.beginPath();
            ctx.moveTo(W - m, H - m - cut - cornerLen);
            ctx.lineTo(W - m, H - m - cut);
            ctx.lineTo(W - m - cut, H - m);
            ctx.lineTo(W - m - cut - cornerLen, H - m);
            ctx.stroke();

            // Pequeño rombo central superior
            ctx.fillStyle = isYellowBg ? '#0A1929' : '#FFD500';
            ctx.save();
            ctx.translate(W / 2, m);
            ctx.rotate(Math.PI / 4);
            ctx.fillRect(-7, -7, 14, 14);
            ctx.restore();
            ctx.restore();
        } else if (activeDesign === 'strokes') {
            // Diseño 3: Pinceladas Artísticas & Bloques en Diagonal
            ctx.save();
            // Bloque diagonal de fondo
            ctx.fillStyle = patColor;
            ctx.beginPath();
            ctx.moveTo(-80, H * 0.18);
            ctx.lineTo(W * 0.62, -60);
            ctx.lineTo(W * 0.88, -60);
            ctx.lineTo(-80, H * 0.36);
            ctx.closePath();
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(W + 80, H * 0.66);
            ctx.lineTo(W * 0.15, H + 60);
            ctx.lineTo(W * 0.48, H + 60);
            ctx.lineTo(W + 80, H * 0.83);
            ctx.closePath();
            ctx.fill();

            // Trazos de pincel seco en esquinas
            ctx.fillStyle = accColor;
            for (let k = 0; k < 5; k++) {
                ctx.save();
                ctx.translate(-30 + k * 14, 65 + k * 22);
                ctx.rotate(-0.28);
                ctx.beginPath();
                ctx.roundRect(0, 0, 270 - k * 32, 11, 6);
                ctx.fill();
                ctx.restore();

                ctx.save();
                ctx.translate(W - 240 + k * 24, H - 150 + k * 20);
                ctx.rotate(-0.28);
                ctx.beginPath();
                ctx.roundRect(0, 0, 280 - k * 28, 11, 6);
                ctx.fill();
                ctx.restore();
            }

            // Salpicaduras sutiles de taller de arte
            const dots = [
                [140, 210, 5], [185, 180, 3], [220, 230, 4],
                [W - 150, 240, 6], [W - 190, 275, 3],
                [160, H - 220, 5], [205, H - 195, 3.5],
                [W - 135, H - 235, 5]
            ];
            ctx.fillStyle = accColor;
            dots.forEach(([dx, dy, r]) => {
                ctx.beginPath();
                ctx.arc(dx, dy, r, 0, Math.PI * 2);
                ctx.fill();
            });
            ctx.restore();
        } else if (activeDesign === 'sketch') {
            // Diseño 4: Boceto & Líneas de Construcción (Guías técnicas de dibujo/torno)
            ctx.save();
            const step = 90;
            ctx.strokeStyle = patColor;
            ctx.lineWidth = 1.2;
            for (let x = step; x < W; x += step) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, H);
                ctx.stroke();
            }
            for (let y = step; y < H; y += step) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(W, y);
                ctx.stroke();
            }

            // Círculos de compás / construcción áurea en el centro
            ctx.strokeStyle = accColor;
            ctx.lineWidth = 2;
            ctx.setLineDash([12, 10]);
            ctx.beginPath();
            ctx.arc(W / 2, H * 0.46, W * 0.39, 0, Math.PI * 2);
            ctx.stroke();

            ctx.setLineDash([]);
            ctx.strokeStyle = patColor;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(W / 2, H * 0.46, W * 0.44, -0.35 * Math.PI, 0.25 * Math.PI);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(W / 2, H * 0.46, W * 0.44, 0.65 * Math.PI, 1.25 * Math.PI);
            ctx.stroke();

            // Franjas sólidas finas de acento arriba y abajo
            ctx.fillStyle = isYellowBg ? '#0A1929' : '#FFD500';
            ctx.fillRect(W * 0.35, 0, W * 0.30, 10);
            ctx.fillRect(W * 0.35, H - 10, W * 0.30, 10);
            ctx.restore();
        }

        const boundsMap = {};

        // Helper interno para dibujar cada elemento
        const renderElement = (el) => {
            ctx.save();
            ctx.translate(el.x, el.y);
            ctx.rotate(((el.rotation || 0) * Math.PI) / 180);
            ctx.globalAlpha = el.opacity !== undefined ? el.opacity : 1;

            if (el.type === 'brush') {
                // Mancha / Pincelada artística detrás de textos
                const bw = el.width || 700;
                const bh = el.height || 260;
                ctx.fillStyle = el.color || '#103478';
                const strips = 7;
                for (let s = 0; s < strips; s++) {
                    const sy = -bh / 2 + (s * bh) / strips;
                    const sh = bh / strips + 14;
                    const jitterL = ((s * 37) % 44) - 22;
                    const jitterR = ((s * 53) % 44) - 22;
                    ctx.beginPath();
                    ctx.roundRect(-bw / 2 + jitterL, sy, bw - jitterL + jitterR, sh, 18);
                    ctx.fill();
                }
                boundsMap[el.id] = { x: el.x, y: el.y, w: bw, h: bh, rotation: el.rotation || 0 };
            } else if (el.type === 'image') {
                const img = getOrLoadImage(el.src);
                const iw = el.width || 300;
                const ih = el.height || 300;
                if (el.whiteBorder) {
                    ctx.fillStyle = '#FFFFFF';
                    ctx.shadowColor = 'rgba(0,0,0,0.45)';
                    ctx.shadowBlur = 24;
                    ctx.fillRect(-iw / 2 - 12, -ih / 2 - 12, iw + 24, ih + 24);
                    ctx.shadowBlur = 0;
                }
                if (img) {
                    ctx.drawImage(img, -iw / 2, -ih / 2, iw, ih);
                } else {
                    ctx.strokeStyle = 'rgba(255,213,0,0.5)';
                    ctx.strokeRect(-iw / 2, -ih / 2, iw, ih);
                }
                boundsMap[el.id] = { x: el.x, y: el.y, w: iw, h: ih, rotation: el.rotation || 0 };
            } else if (el.type === 'social_icons') {
                // Los 4 íconos amarillos de Instagram (Guardar, Corazón, Comentario, Avión de compartir)
                const totalW = el.width || 680;
                const iconScale = totalW / 680;
                const spacing = 185 * iconScale;
                const startX = -1.5 * spacing;

                ctx.strokeStyle = el.color || '#FFEE33';
                ctx.lineWidth = 10 * iconScale;
                ctx.lineJoin = 'round';
                ctx.lineCap = 'round';

                // 1. Bookmark (Guardar)
                ctx.save();
                ctx.translate(startX, 0);
                ctx.scale(iconScale, iconScale);
                ctx.beginPath();
                ctx.moveTo(-36, -46);
                ctx.lineTo(36, -46);
                ctx.lineTo(36, 46);
                ctx.lineTo(0, 14);
                ctx.lineTo(-36, 46);
                ctx.closePath();
                ctx.stroke();
                ctx.restore();

                // 2. Heart (Me Gusta)
                ctx.save();
                ctx.translate(startX + spacing, 0);
                ctx.scale(iconScale, iconScale);
                ctx.beginPath();
                ctx.moveTo(0, 42);
                ctx.bezierCurveTo(-55, 5, -58, -42, -24, -42);
                ctx.bezierCurveTo(-8, -42, 0, -28, 0, -22);
                ctx.bezierCurveTo(0, -28, 8, -42, 24, -42);
                ctx.bezierCurveTo(58, -42, 55, 5, 0, 42);
                ctx.stroke();
                ctx.restore();

                // 3. Comment Bubble (Comentar)
                ctx.save();
                ctx.translate(startX + spacing * 2, 0);
                ctx.scale(iconScale, iconScale);
                ctx.beginPath();
                ctx.arc(0, -2, 42, 0.35 * Math.PI, 2.15 * Math.PI);
                ctx.lineTo(42, 42);
                ctx.closePath();
                ctx.stroke();
                ctx.restore();

                // 4. Share Paper Plane (Compartir)
                ctx.save();
                ctx.translate(startX + spacing * 3, 0);
                ctx.scale(iconScale, iconScale);
                ctx.beginPath();
                ctx.moveTo(-46, -36);
                ctx.lineTo(46, -36);
                ctx.lineTo(0, 46);
                ctx.lineTo(-10, -4);
                ctx.closePath();
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(-10, -4);
                ctx.lineTo(46, -36);
                ctx.stroke();
                ctx.restore();

                boundsMap[el.id] = { x: el.x, y: el.y, w: totalW, h: 120 * iconScale, rotation: el.rotation || 0 };
            } else if (el.type === 'text') {
                const fontSize = el.fontSize || 96;
                const fontFam = el.fontFamily || 'Bebas Neue';
                const weight = el.fontWeight || '400';
                ctx.font = `${weight} ${fontSize}px "${fontFam}", sans-serif`;
                ctx.textBaseline = 'middle';

                const rawContent = el.uppercase ? (el.text || '').toUpperCase() : (el.text || '');
                const paragraphs = rawContent.split('\n');
                const maxW = el.maxWidth || W * 0.86;

                // Tokenizar respetando segmentos entre *asteriscos* para pintarlos con accentColor
                const wrappedLines = [];
                paragraphs.forEach((para) => {
                    if (!para.trim()) {
                        wrappedLines.push([]);
                        return;
                    }
                    // Dividir por *...*
                    const parts = para.split(/(\*[^*]+\*)/g).filter(Boolean);
                    const words = [];
                    parts.forEach((part) => {
                        const isAccent = part.startsWith('*') && part.endsWith('*') && part.length > 2;
                        const clean = isAccent ? part.slice(1, -1) : part;
                        clean.split(/\s+/).filter(Boolean).forEach((w) => {
                            words.push({ word: w, isAccent });
                        });
                    });

                    let currentLine = [];
                    const spaceW = ctx.measureText(' ').width;

                    words.forEach((wObj) => {
                        const wWidth = ctx.measureText(wObj.word).width;
                        const curWidth = currentLine.reduce((acc, item, idx) => acc + item.width + (idx > 0 ? spaceW : 0), 0);
                        if (currentLine.length > 0 && curWidth + spaceW + wWidth > maxW) {
                            wrappedLines.push(currentLine);
                            currentLine = [{ ...wObj, width: wWidth }];
                        } else {
                            currentLine.push({ ...wObj, width: wWidth });
                        }
                    });
                    if (currentLine.length > 0) wrappedLines.push(currentLine);
                });

                const lineH = fontSize * (el.lineHeight || 1.08);
                const totalTextH = Math.max(lineH, wrappedLines.length * lineH);
                const spaceW = ctx.measureText(' ').width;
                let maxMeasuredW = 120;

                const lineWidths = wrappedLines.map(line => {
                    const lw = line.reduce((acc, item, idx) => acc + item.width + (idx > 0 ? spaceW : 0), 0);
                    if (lw > maxMeasuredW) maxMeasuredW = lw;
                    return lw;
                });

                // Fondo tipo etiqueta/pincelada opcional en texto
                if (el.brushBg) {
                    ctx.save();
                    ctx.fillStyle = el.brushColor || '#FFD500';
                    const padX = fontSize * 0.55;
                    const padY = fontSize * 0.32;
                    ctx.beginPath();
                    ctx.roundRect(
                        -maxMeasuredW / 2 - padX,
                        -totalTextH / 2 - padY,
                        maxMeasuredW + padX * 2,
                        totalTextH + padY * 2,
                        14
                    );
                    ctx.fill();
                    ctx.restore();
                }

                if (el.glow) {
                    ctx.shadowColor = el.accentColor || '#FFE600';
                    ctx.shadowBlur = 24;
                }

                wrappedLines.forEach((line, lIdx) => {
                    const lw = lineWidths[lIdx];
                    const lineY = -totalTextH / 2 + lIdx * lineH + lineH / 2;
                    let cursorX = -lw / 2;
                    if (el.align === 'left') cursorX = -maxMeasuredW / 2;
                    if (el.align === 'right') cursorX = maxMeasuredW / 2 - lw;

                    line.forEach((token, tIdx) => {
                        ctx.fillStyle = token.isAccent ? (el.accentColor || '#FFD500') : (el.color || '#FFFFFF');
                        ctx.textAlign = 'left';
                        ctx.fillText(token.word, cursorX, lineY);
                        cursorX += token.width + (tIdx < line.length - 1 ? spaceW : 0);
                    });
                });

                ctx.shadowBlur = 0;
                boundsMap[el.id] = {
                    x: el.x,
                    y: el.y,
                    w: Math.max(maxMeasuredW + 30, 140),
                    h: Math.max(totalTextH + 24, 60),
                    rotation: el.rotation || 0
                };
            }

            ctx.restore();
        };

        // 3. Si tiene pie de papel rasgado oscuro (estilo post Breccia), dibujamos primero las fotos que estén arriba y luego el papel rasgado debajo de los textos del pie
        if (slide.tornFooter) {
            const imagesFirst = slide.elements.filter(e => e.type === 'image' && e.src !== '/images/rooster-logo-transparent.png');
            const restElements = slide.elements.filter(e => !(e.type === 'image' && e.src !== '/images/rooster-logo-transparent.png'));

            imagesFirst.forEach(renderElement);

            // Pie oscuro con borde superior de papel rasgado
            const tornY = slide.tornY || Math.round(H * 0.68);
            const pts = generateTornPoints(W, tornY, 7);
            ctx.save();
            ctx.fillStyle = 'rgba(18, 20, 24, 0.90)';
            ctx.beginPath();
            ctx.moveTo(0, H);
            pts.forEach(p => ctx.lineTo(p.x, p.y));
            ctx.lineTo(W, H);
            ctx.closePath();
            ctx.fill();
            ctx.restore();

            restElements.forEach(renderElement);
        } else {
            slide.elements.forEach(renderElement);
        }

        // 4. Capa de trazos a mano alzada (Tableta gráfica / Mouse)
        const allStrokes = [...(slide.strokes || [])];
        if (currentStrokeRef.current) allStrokes.push(currentStrokeRef.current);

        if (allStrokes.length > 0) {
            // Dibujar trazos en un canvas temporal para que la goma de borrar no borre el fondo de la placa
            const off = document.createElement('canvas');
            off.width = W;
            off.height = H;
            const octx = off.getContext('2d');
            octx.lineCap = 'round';
            octx.lineJoin = 'round';

            allStrokes.forEach((st) => {
                if (!st.points || st.points.length === 0) return;
                octx.save();
                octx.globalCompositeOperation = st.erase ? 'destination-out' : 'source-over';
                octx.strokeStyle = st.color || '#FFD500';
                octx.fillStyle = st.color || '#FFD500';

                if (st.points.length === 1) {
                    const p0 = st.points[0];
                    octx.beginPath();
                    octx.arc(p0.x, p0.y, (st.size * (p0.p || 1)) / 2, 0, Math.PI * 2);
                    octx.fill();
                } else {
                    for (let i = 1; i < st.points.length; i++) {
                        const prev = st.points[i - 1];
                        const curr = st.points[i];
                        const pressureFactor = curr.p ? (0.45 + curr.p * 0.9) : 1;
                        octx.lineWidth = Math.max(1.5, st.size * pressureFactor);
                        octx.beginPath();
                        octx.moveTo(prev.x, prev.y);
                        octx.lineTo(curr.x, curr.y);
                        octx.stroke();
                    }
                }
                octx.restore();
            });

            ctx.drawImage(off, 0, 0);
        }

        // 5. Guías y tiradores interactivos del elemento seleccionado (solo en vista previa, NO al exportar PNG)
        if (includeSelectionUI && toolMode === 'select' && selectedElId && boundsMap[selectedElId]) {
            const b = boundsMap[selectedElId];
            ctx.save();
            ctx.translate(b.x, b.y);
            ctx.rotate(((b.rotation || 0) * Math.PI) / 180);

            ctx.strokeStyle = '#FFD500';
            ctx.lineWidth = 3;
            ctx.setLineDash([10, 8]);
            ctx.strokeRect(-b.w / 2, -b.h / 2, b.w, b.h);
            ctx.setLineDash([]);

            // Línea y manija de rotación arriba
            ctx.beginPath();
            ctx.moveTo(0, -b.h / 2);
            ctx.lineTo(0, -b.h / 2 - 48);
            ctx.stroke();

            ctx.fillStyle = '#FFD500';
            ctx.beginPath();
            ctx.arc(0, -b.h / 2 - 48, 16, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#0A1929';
            ctx.font = 'bold 18px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('↻', 0, -b.h / 2 - 48);

            // Manija de redimensionar en esquina inferior derecha
            ctx.fillStyle = '#FFFFFF';
            ctx.strokeStyle = '#0A1929';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(b.w / 2, b.h / 2, 16, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.restore();
        }

        if (includeSelectionUI) {
            elementBoundsRef.current = boundsMap;
        }
    }, [getOrLoadImage, selectedElId, toolMode]);

    // Re-dibujar canvas cada vez que cambia la placa, selección o fuentes
    useEffect(() => {
        if (subTab !== 'editor') return;
        const canvas = canvasRef.current;
        if (!canvas || !activeSlide) return;
        const ctx = canvas.getContext('2d');
        drawSlideToCanvas(ctx, activeSlide, currentFormat, true);
    }, [subTab, activeSlide, currentFormat, drawSlideToCanvas, fontsLoaded]);

    // ========================================================================
    // INTERACCIÓN EN EL LIENZO: MOVER, ESCALAR, ROTAR Y DIBUJAR CON TABLETA
    // ========================================================================
    const getCanvasCoords = (e) => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY,
            pressure: e.pressure && e.pressure > 0 ? e.pressure : 0.75
        };
    };

    const toLocalCoords = (px, py, box) => {
        const dx = px - box.x;
        const dy = py - box.y;
        const rad = (-(box.rotation || 0) * Math.PI) / 180;
        return {
            lx: dx * Math.cos(rad) - dy * Math.sin(rad),
            ly: dx * Math.sin(rad) + dy * Math.cos(rad)
        };
    };

    const handlePointerDown = (e) => {
        if (!activeSlide) return;
        const canvas = canvasRef.current;
        canvas.setPointerCapture(e.pointerId);
        const pt = getCanvasCoords(e);

        // MODO DIBUJO / GOMA CON TABLETA GRÁFICA
        if (toolMode === 'draw' || toolMode === 'erase') {
            currentStrokeRef.current = {
                color: brushColor,
                size: brushSize,
                erase: toolMode === 'erase',
                points: [{ x: pt.x, y: pt.y, p: pt.pressure }]
            };
            const ctx = canvas.getContext('2d');
            drawSlideToCanvas(ctx, activeSlide, currentFormat, false);
            return;
        }

        // MODO SELECCIÓN / TRANSFORMACIÓN
        const bounds = elementBoundsRef.current;

        // 1. Verificar si tocó la manija de rotación o escala del elemento seleccionado
        if (selectedElId && bounds[selectedElId]) {
            const b = bounds[selectedElId];
            const { lx, ly } = toLocalCoords(pt.x, pt.y, b);

            // Manija de rotación: (0, -b.h/2 - 48)
            if (Math.hypot(lx - 0, ly - (-b.h / 2 - 48)) <= 28) {
                const el = activeSlide.elements.find(item => item.id === selectedElId);
                dragStateRef.current = {
                    mode: 'rotate',
                    elId: selectedElId,
                    centerX: b.x,
                    centerY: b.y,
                    startAngle: Math.atan2(pt.y - b.y, pt.x - b.x),
                    initialRotation: el?.rotation || 0
                };
                return;
            }

            // Manija de escala: (b.w/2, b.h/2)
            if (Math.hypot(lx - b.w / 2, ly - b.h / 2) <= 28) {
                const el = activeSlide.elements.find(item => item.id === selectedElId);
                const startDist = Math.max(20, Math.hypot(pt.x - b.x, pt.y - b.y));
                dragStateRef.current = {
                    mode: 'scale',
                    elId: selectedElId,
                    centerX: b.x,
                    centerY: b.y,
                    startDist,
                    initialFontSize: el?.fontSize || 96,
                    initialWidth: el?.width || b.w,
                    initialHeight: el?.height || b.h,
                    initialMaxWidth: el?.maxWidth || currentFormat.width * 0.85
                };
                return;
            }
        }

        // 2. Buscar de arriba hacia abajo si hizo clic sobre algún elemento
        const els = [...activeSlide.elements].reverse();
        for (const el of els) {
            const b = bounds[el.id];
            if (!b) continue;
            const { lx, ly } = toLocalCoords(pt.x, pt.y, b);
            if (Math.abs(lx) <= b.w / 2 + 12 && Math.abs(ly) <= b.h / 2 + 12) {
                setSelectedElId(el.id);
                dragStateRef.current = {
                    mode: 'move',
                    elId: el.id,
                    offsetX: pt.x - el.x,
                    offsetY: pt.y - el.y
                };
                return;
            }
        }

        // Clic afuera deselecciona
        setSelectedElId(null);
    };

    const handlePointerMove = (e) => {
        if (!activeSlide) return;

        // Si está dibujando con tableta / mouse
        if (currentStrokeRef.current) {
            const pt = getCanvasCoords(e);
            currentStrokeRef.current.points.push({ x: pt.x, y: pt.y, p: pt.pressure });
            const ctx = canvasRef.current.getContext('2d');
            drawSlideToCanvas(ctx, activeSlide, currentFormat, false);
            return;
        }

        const drag = dragStateRef.current;
        if (!drag) return;
        const pt = getCanvasCoords(e);

        if (drag.mode === 'move') {
            let nx = Math.round(pt.x - drag.offsetX);
            let ny = Math.round(pt.y - drag.offsetY);
            // Imán suave al centro horizontal de la placa
            if (Math.abs(nx - currentFormat.width / 2) < 16) {
                nx = currentFormat.width / 2;
            }
            updateElementById(drag.elId, { x: nx, y: ny });
        } else if (drag.mode === 'rotate') {
            const curAngle = Math.atan2(pt.y - drag.centerY, pt.x - drag.centerX);
            const deltaDeg = ((curAngle - drag.startAngle) * 180) / Math.PI;
            let nextRot = Math.round(drag.initialRotation + deltaDeg);
            if (Math.abs(nextRot) < 4) nextRot = 0;
            updateElementById(drag.elId, { rotation: nextRot });
        } else if (drag.mode === 'scale') {
            const curDist = Math.max(20, Math.hypot(pt.x - drag.centerX, pt.y - drag.centerY));
            const factor = Math.max(0.25, Math.min(4, curDist / drag.startDist));
            const targetEl = activeSlide.elements.find(item => item.id === drag.elId);
            if (!targetEl) return;

            if (targetEl.type === 'text') {
                updateElementById(drag.elId, {
                    fontSize: Math.round(Math.max(20, Math.min(260, drag.initialFontSize * factor)))
                });
            } else {
                updateElementById(drag.elId, {
                    width: Math.round(drag.initialWidth * factor),
                    height: Math.round(drag.initialHeight * factor)
                });
            }
        }
    };

    const handlePointerUp = () => {
        if (currentStrokeRef.current) {
            const finishedStroke = currentStrokeRef.current;
            currentStrokeRef.current = null;
            updateActiveSlide(sl => ({
                ...sl,
                strokes: [...(sl.strokes || []), finishedStroke]
            }));
        }
        dragStateRef.current = null;
    };

    // ========================================================================
    // EDICIÓN DE CAPAS, IMÁGENES Y QUITAR FONDO INTELIGENTE
    // ========================================================================
    const updateActiveSlide = (updater) => {
        setSlides(prev => prev.map((sl, idx) => (idx === activeSlideIdx ? updater(sl) : sl)));
    };

    const updateElementById = (elId, patch) => {
        updateActiveSlide(sl => ({
            ...sl,
            elements: sl.elements.map(el => (el.id === elId ? { ...el, ...patch } : el))
        }));
    };

    const addTextLayer = (isHeadline = true) => {
        const W = currentFormat.width;
        const H = currentFormat.height;
        const newEl = {
            id: makeId('txt'),
            type: 'text',
            text: isHeadline ? 'NUEVO *TITULAR*' : 'Texto secundario editable',
            x: W / 2,
            y: H / 2,
            fontFamily: isHeadline ? 'Bebas Neue' : 'Raleway',
            fontSize: isHeadline ? 108 : 44,
            fontWeight: '400',
            lineHeight: isHeadline ? 1.05 : 1.32,
            align: 'center',
            color: '#FFFFFF',
            accentColor: '#FFD500',
            uppercase: isHeadline,
            maxWidth: W * 0.84,
            rotation: 0,
            brushBg: false,
            brushColor: '#103478',
            glow: false
        };
        updateActiveSlide(sl => ({ ...sl, elements: [...sl.elements, newEl] }));
        setSelectedElId(newEl.id);
        setToolMode('select');
    };

    const addLogoLayer = (src = '/images/rooster-logo-transparent.png', label = 'Logo Rooster PNG', w = 300, h = 175) => {
        const W = currentFormat.width;
        const H = currentFormat.height;
        const newEl = {
            id: makeId('img'),
            type: 'image',
            src,
            originalSrc: src,
            label,
            x: W / 2,
            y: H - 160,
            width: w,
            height: h,
            rotation: 0,
            opacity: 1,
            whiteBorder: false
        };
        updateActiveSlide(sl => ({ ...sl, elements: [...sl.elements, newEl] }));
        setSelectedElId(newEl.id);
        setToolMode('select');
    };

    const addBrushLayer = () => {
        const W = currentFormat.width;
        const H = currentFormat.height;
        const newEl = {
            id: makeId('brush'),
            type: 'brush',
            x: W / 2,
            y: H / 2,
            width: 720,
            height: 260,
            color: '#FFD500',
            rotation: 0,
            opacity: 0.92
        };
        // Insertar debajo de los textos por defecto
        updateActiveSlide(sl => ({ ...sl, elements: [newEl, ...sl.elements] }));
        setSelectedElId(newEl.id);
        setToolMode('select');
    };

    const addSocialIconsLayer = () => {
        const W = currentFormat.width;
        const H = currentFormat.height;
        const newEl = {
            id: makeId('icons'),
            type: 'social_icons',
            x: W / 2,
            y: Math.round(H * 0.72),
            width: 660,
            height: 110,
            color: '#FFEE33',
            rotation: 0
        };
        updateActiveSlide(sl => ({ ...sl, elements: [...sl.elements, newEl] }));
        setSelectedElId(newEl.id);
        setToolMode('select');
    };

    const handleImageFile = (file) => {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            const dataUrl = ev.target.result;
            const probe = new window.Image();
            probe.onload = () => {
                const W = currentFormat.width;
                const H = currentFormat.height;
                const maxTargetW = W * 0.72;
                const scale = Math.min(1, maxTargetW / probe.naturalWidth);
                const finalW = Math.round(probe.naturalWidth * scale);
                const finalH = Math.round(probe.naturalHeight * scale);

                const newEl = {
                    id: makeId('img'),
                    type: 'image',
                    src: dataUrl,
                    originalSrc: dataUrl,
                    label: file.name,
                    x: W / 2,
                    y: H * 0.48,
                    width: finalW,
                    height: finalH,
                    rotation: 0,
                    opacity: 1,
                    whiteBorder: false
                };
                updateActiveSlide(sl => ({ ...sl, elements: [...sl.elements, newEl] }));
                setSelectedElId(newEl.id);
                setToolMode('select');
            };
            probe.src = dataUrl;
        };
        reader.readAsDataURL(file);
    };

    // Eliminador inteligente de fondo (100% en navegador: detecta color de borde o color elegido + suavizado)
    const removeImageBackground = (mode = 'auto') => {
        if (!selectedElement || selectedElement.type !== 'image') return;
        const baseSrc = selectedElement.originalSrc || selectedElement.src;
        const img = new window.Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
            const c = document.createElement('canvas');
            c.width = img.naturalWidth;
            c.height = img.naturalHeight;
            const cctx = c.getContext('2d');
            cctx.drawImage(img, 0, 0);

            const imgData = cctx.getImageData(0, 0, c.width, c.height);
            const d = imgData.data;

            let tr = 255, tg = 255, tb = 255;
            if (mode === 'auto') {
                // Promediar las 4 esquinas de la imagen para detectar el color de fondo real
                const corners = [
                    0,
                    (c.width - 1) * 4,
                    (c.height - 1) * c.width * 4,
                    ((c.height - 1) * c.width + (c.width - 1)) * 4
                ];
                let sr = 0, sg = 0, sb = 0;
                corners.forEach(idx => {
                    sr += d[idx];
                    sg += d[idx + 1];
                    sb += d[idx + 2];
                });
                tr = Math.round(sr / 4);
                tg = Math.round(sg / 4);
                tb = Math.round(sb / 4);
            } else {
                const hex = bgTargetColor.replace('#', '');
                tr = parseInt(hex.substring(0, 2), 16) || 255;
                tg = parseInt(hex.substring(2, 4), 16) || 255;
                tb = parseInt(hex.substring(4, 6), 16) || 255;
            }

            const tol = Number(bgTolerance) || 38;
            const softEdge = tol + 18;

            for (let i = 0; i < d.length; i += 4) {
                const dist = Math.sqrt(
                    (d[i] - tr) ** 2 +
                    (d[i + 1] - tg) ** 2 +
                    (d[i + 2] - tb) ** 2
                );
                if (dist <= tol) {
                    d[i + 3] = 0;
                } else if (dist < softEdge) {
                    const ratio = (dist - tol) / (softEdge - tol);
                    d[i + 3] = Math.round(d[i + 3] * ratio);
                }
            }

            cctx.putImageData(imgData, 0, 0);
            const processedUrl = c.toDataURL('image/png');
            updateElementById(selectedElement.id, {
                src: processedUrl,
                originalSrc: baseSrc
            });
        };
        img.src = baseSrc;
    };

    const pushUndoSnapshot = () => {
        if (!activeSlide) return;
        undoStackRef.current = [
            ...undoStackRef.current.slice(-24),
            {
                slideIdx: activeSlideIdx,
                elements: JSON.parse(JSON.stringify(activeSlide.elements || [])),
                strokes: JSON.parse(JSON.stringify(activeSlide.strokes || []))
            }
        ];
    };

    const undoLastAction = () => {
        if ((toolMode === 'draw' || toolMode === 'erase') && activeSlide?.strokes?.length > 0) {
            updateActiveSlide(sl => ({ ...sl, strokes: sl.strokes.slice(0, -1) }));
            showToast('↩ Trazo deshecho (Ctrl+Z)');
            return;
        }
        const stack = undoStackRef.current;
        if (stack.length === 0) return;
        const last = stack[stack.length - 1];
        undoStackRef.current = stack.slice(0, -1);
        setSlides(prev => prev.map((sl, idx) => (
            idx === last.slideIdx
                ? { ...sl, elements: last.elements, strokes: last.strokes }
                : sl
        )));
        setActiveSlideIdx(last.slideIdx);
        setSelectedElId(null);
        showToast('↩ Acción deshecha (Ctrl+Z)');
    };

    const copySelectedLayer = () => {
        if (!selectedElement) return;
        layerClipboardRef.current = {
            element: JSON.parse(JSON.stringify(selectedElement)),
            wasCut: false,
            pasteCount: 0
        };
        setHasClipboardLayer(true);
        if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
            navigator.clipboard.writeText('__ROOSTER_LAYER__').catch(() => {});
        }
        showToast('📋 Copiado (Ctrl+V para pegar encima)');
    };

    const cutSelectedLayer = () => {
        if (!selectedElement) return;
        pushUndoSnapshot();
        layerClipboardRef.current = {
            element: JSON.parse(JSON.stringify(selectedElement)),
            wasCut: true,
            pasteCount: 0
        };
        setHasClipboardLayer(true);
        if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
            navigator.clipboard.writeText('__ROOSTER_LAYER__').catch(() => {});
        }
        updateActiveSlide(sl => ({
            ...sl,
            elements: sl.elements.filter(e => e.id !== selectedElement.id)
        }));
        setSelectedElId(null);
        showToast('✂️ Cortado (Ctrl+V para pegarlo arriba de todo)');
    };

    const pasteClipboardLayer = () => {
        const clip = layerClipboardRef.current;
        if (!clip || !clip.element) return;
        pushUndoSnapshot();

        // Si acaba de cortar (Ctrl+X), el primer Ctrl+V lo pega exactamente en su misma posición pero ARRIBA de todas las capas!
        const offset = (clip.wasCut && clip.pasteCount === 0) ? 0 : 28 * ((clip.pasteCount % 5) + 1);
        const pasted = {
            ...JSON.parse(JSON.stringify(clip.element)),
            id: makeId(clip.element.type),
            x: clip.element.x + offset,
            y: clip.element.y + offset
        };
        clip.pasteCount += 1;

        updateActiveSlide(sl => ({
            ...sl,
            elements: [...sl.elements, pasted]
        }));
        setSelectedElId(pasted.id);
        setToolMode('select');
        showToast('📥 Pegado en la capa superior');
    };

    const moveLayerOrder = (direction) => {
        if (!selectedElId) return;
        pushUndoSnapshot();
        updateActiveSlide(sl => {
            const arr = [...sl.elements];
            const idx = arr.findIndex(e => e.id === selectedElId);
            if (idx === -1) return sl;

            if (direction === 'front') {
                const [item] = arr.splice(idx, 1);
                arr.push(item);
                showToast('⏫ Enviado arriba de todo');
                return { ...sl, elements: arr };
            }
            if (direction === 'back') {
                const [item] = arr.splice(idx, 1);
                arr.unshift(item);
                showToast('⏬ Enviado atrás de todo');
                return { ...sl, elements: arr };
            }

            const targetIdx = direction === 'up' ? idx + 1 : idx - 1;
            if (targetIdx < 0 || targetIdx >= arr.length) return sl;
            const temp = arr[idx];
            arr[idx] = arr[targetIdx];
            arr[targetIdx] = temp;
            return { ...sl, elements: arr };
        });
    };

    const duplicateSelectedLayer = () => {
        if (!selectedElement) return;
        pushUndoSnapshot();
        const copy = {
            ...selectedElement,
            id: makeId(selectedElement.type),
            x: selectedElement.x + 35,
            y: selectedElement.y + 35
        };
        updateActiveSlide(sl => ({ ...sl, elements: [...sl.elements, copy] }));
        setSelectedElId(copy.id);
        showToast('📑 Capa duplicada');
    };

    const deleteSelectedLayer = () => {
        if (!selectedElId) return;
        pushUndoSnapshot();
        updateActiveSlide(sl => ({
            ...sl,
            elements: sl.elements.filter(e => e.id !== selectedElId)
        }));
        setSelectedElId(null);
        showToast('🗑️ Capa eliminada (Ctrl+Z para deshacer)');
    };

    // ========================================================================
    // GENERADOR DE IMÁGENES CON GOOGLE IA (GEMINI IMAGE / IMAGEN 3 & 4)
    // ========================================================================
    const suggestPromptFromActiveSlide = () => {
        if (!activeSlide) return;
        const slideText = (activeSlide.elements || [])
            .filter(e => e.type === 'text')
            .map(e => (e.text || '').replace(/\*/g, ''))
            .join(' ')
            .toLowerCase();

        let suggestion = 'Fotografía artística de estudio oscuro de una mesa de dibujante con bocetos a lápiz grafito, estilógrafos y luz cálida lateral dramática, estética minimalista elegante, sin texto ni letras';
        if (/cer[aá]m|barro|arcilla|horno|taza|cuero/.test(slideText)) {
            suggestion = 'Fotografía artística de estudio con fondo oscuro profundo mostrando manos de ceramista modelando una pieza de barro artesanal húmeda con iluminación lateral cálida dramática, alta textura, sin texto ni letras';
        } else if (/mano|dedo|palma/.test(slideText)) {
            suggestion = 'Ilustración artística de estudio anatómico de manos expresivas dibujadas en grafito y trazos dorados sutiles sobre fondo azul marino oscuro, estilo academia de arte, sin texto ni letras';
        } else if (/rostro|ojo|retrato|cabeza|espejo/.test(slideText)) {
            suggestion = 'Ilustración artística de retrato con planos de luz y sombra marcados (claroscuro escultórico) en tonos azul profundo, blanco tiza y acentos cálidos dorados, sin texto ni letras';
        } else if (/tinta|entint|pluma|manga|c[oó]mic|viñeta|breccia/.test(slideText)) {
            suggestion = 'Ilustración dinámica en tinta china de alto contraste blanco y negro con sutil iluminación azul nocturna y acento dorado, estética historieta de autor, sin texto ni globos de diálogo';
        } else if (/color|sombr|luz|pintura|acuarela/.test(slideText)) {
            suggestion = 'Bodegón artístico iluminado con luz cálida lateral y sombras frías azuladas/violetas vibrantes, pinceladas expresivas de taller de arte, fondo oscuro elegante, sin texto';
        } else if (/animaci[oó]n|movimiento|cuadro/.test(slideText)) {
            suggestion = 'Secuencia artística de bocetos de animación 2D tradicional superpuestos con líneas de acción fluidas luminosas sobre mesa de luz oscura, sin texto ni letras';
        }
        setAiImagePrompt(suggestion);
    };

    const handleGenerateGoogleImage = async () => {
        const cleanKey = (geminiKey || '').trim();
        let cleanPrompt = (aiImagePrompt || '').trim();
        if (!cleanPrompt) {
            suggestPromptFromActiveSlide();
            alert('Te escribimos una sugerencia automática basada en tu placa. Revisala y volvé a tocar "Generar e Insertar".');
            return;
        }

        if (cleanKey) {
            persistSocialSettings(cleanKey, undefined);
        }

        setIsGeneratingAiImage(true);
        setAiImageStatus('Preparando generación artística...');

        try {
            let generatedDataUrl = null;
            let usedEngineLabel = 'IA';
            let englishArtPrompt = cleanPrompt;

            // PASO 1: Si tiene API Key de Google, intentar primero si su cuenta tiene cuota activa en Google Image,
            // y si su plan gratuito de Google tiene limit: 0 en imágenes (muy común sin tarjeta vinculada),
            // usar Gemini Texto (que SÍ es gratis en su API Key) para potenciar el prompt y generar gratis con Flux Art IA!
            if (cleanKey) {
                try {
                    const listRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(cleanKey)}`);
                    const listData = await listRes.json();
                    if (listRes.ok && Array.isArray(listData?.models)) {
                        const allModels = listData.models;

                        // Intentar únicamente el modelo flash-image más liviano primero; si devuelve limit: 0 (Free Tier sin billing), saltar directo a Flux Gratis sin perder tiempo
                        const flashImgModel = allModels
                            .map(m => (m?.name || '').replace(/^models\//, ''))
                            .find(n => n.includes('gemini') && n.includes('flash') && n.includes('image'));

                        if (flashImgModel) {
                            setAiImageStatus(`Verificando motor Google (${flashImgModel})...`);
                            const gImgRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${flashImgModel}:generateContent?key=${encodeURIComponent(cleanKey)}`, {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({
                                    contents: [{ parts: [{ text: `${cleanPrompt}. Pure visual artwork/photography, strictly no text, no letters, no words.` }] }],
                                    generationConfig: { responseModalities: ['TEXT', 'IMAGE'] }
                                })
                            });
                            if (gImgRes.ok) {
                                const gImgData = await gImgRes.json();
                                const imgPart = (gImgData?.candidates?.[0]?.content?.parts || []).find(p => p.inlineData?.data || p.inline_data?.data);
                                if (imgPart) {
                                    const inl = imgPart.inlineData || imgPart.inline_data;
                                    generatedDataUrl = `data:${inl.mimeType || 'image/png'};base64,${inl.data}`;
                                    usedEngineLabel = `Google ${flashImgModel}`;
                                }
                            }
                        }

                        // Si Google Free Tier tiene limit: 0 para imágenes, usamos Gemini Flash (texto gratuito) para traducir y enriquecer el prompt artístico para Flux!
                        if (!generatedDataUrl) {
                            const textFlashModel = allModels
                                .filter(m => (m?.name || '').startsWith('models/gemini-') && (m?.supportedGenerationMethods || []).includes('generateContent') && !/image|tts|audio|embedding|robotics|computer-use/i.test(m.name))
                                .map(m => m.name.replace(/^models\//, ''))
                                .sort((a, b) => (b.includes('flash') ? 1 : 0) - (a.includes('flash') ? 1 : 0))[0];

                            if (textFlashModel) {
                                setAiImageStatus('Optimizando dirección de arte con Gemini + generando imagen HD gratis...');
                                const trRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${textFlashModel}:generateContent?key=${encodeURIComponent(cleanKey)}`, {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({
                                        contents: [{
                                            parts: [{
                                                text: `Convert this visual description into a concise, high-end English image generation prompt (max 45 words) for an art school visual post. Emphasize atmospheric lighting, rich artistic texture, and strictly specify "no text, no typography, no watermark". Output ONLY the English prompt:\n"${cleanPrompt}"`
                                            }]
                                        }],
                                        generationConfig: { temperature: 0.7, thinkingConfig: { thinkingBudget: 0 } }
                                    })
                                });
                                if (trRes.ok) {
                                    const trData = await trRes.json();
                                    const trTxt = (trData?.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join(' ').trim();
                                    if (trTxt && trTxt.length > 12) {
                                        englishArtPrompt = trTxt.replace(/^["']|["']$/g, '');
                                    }
                                }
                            }
                        }
                    }
                } catch (_) {
                    // Si falla la consulta opcional a Gemini, continuamos directo al motor gratuito Flux
                }
            }

            // PASO 2: Motor Gratuito Sin Límites (Flux Art IA) — funciona sin tarjeta de crédito y sin límite 0 de Free Tier
            if (!generatedDataUrl) {
                setAiImageStatus('Generando imagen artística HD gratuita (Flux IA)...');
                const targetW = 864;
                const targetH = formatKey === 'story' ? 1536 : (formatKey === 'square' ? 864 : 1080);
                const randomSeed = Math.floor(Math.random() * 999999);
                const encoded = encodeURIComponent(`${englishArtPrompt}, studio lighting, clean composition, no text, no letters, no watermark`);
                const directFluxUrl = `https://image.pollinations.ai/prompt/${encoded}?width=${targetW}&height=${targetH}&nologo=true&model=flux&seed=${randomSeed}`;

                // Intentar descarga directa en el navegador (rápida, CORS habilitado y sin timeout de servidor)
                try {
                    const imgRes = await fetch(directFluxUrl);
                    if (imgRes.ok) {
                        const blob = await imgRes.blob();
                        if (blob.size > 1000) {
                            generatedDataUrl = await new Promise((resolve, reject) => {
                                const reader = new FileReader();
                                reader.onloadend = () => resolve(reader.result);
                                reader.onerror = reject;
                                reader.readAsDataURL(blob);
                            });
                            usedEngineLabel = 'Gemini + Flux Art IA (Gratis)';
                        }
                    }
                } catch (_) {
                    // Caer al proxy del servidor si el navegador bloqueó la petición directa
                }

                // Respaldo vía nuestro servidor (/api/v2/admin/ai-image)
                if (!generatedDataUrl) {
                    const proxyRes = await fetch('/api/v2/admin/ai-image', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            prompt: englishArtPrompt,
                            width: targetW,
                            height: targetH,
                            seed: randomSeed
                        })
                    });
                    const proxyData = await proxyRes.json();
                    if (proxyRes.ok && proxyData.status === 'success' && proxyData.dataUrl) {
                        generatedDataUrl = proxyData.dataUrl;
                        usedEngineLabel = 'Flux Art IA (Gratis)';
                    } else {
                        throw new Error(proxyData.message || 'No se pudo generar la imagen en este momento. Probá tocar "Generar e Insertar" nuevamente.');
                    }
                }
            }

            // Insertar la imagen generada según el modo elegido
            if (aiImagePlacement === 'background') {
                updateActiveSlide(sl => ({
                    ...sl,
                    bgImageSrc: generatedDataUrl,
                    bgImageDim: sl.bgImageDim !== undefined ? sl.bgImageDim : 0.58
                }));
            } else {
                const probe = new window.Image();
                probe.onload = () => {
                    const W = currentFormat.width;
                    const H = currentFormat.height;
                    const maxW = W * 0.74;
                    const scale = Math.min(1, maxW / (probe.naturalWidth || 800));
                    const newEl = {
                        id: makeId('img'),
                        type: 'image',
                        src: generatedDataUrl,
                        originalSrc: generatedDataUrl,
                        label: 'Imagen Generada IA',
                        x: W / 2,
                        y: H * 0.46,
                        width: Math.round((probe.naturalWidth || 800) * scale),
                        height: Math.round((probe.naturalHeight || 800) * scale),
                        rotation: 0,
                        opacity: 1,
                        whiteBorder: false
                    };
                    updateActiveSlide(sl => ({ ...sl, elements: [...sl.elements, newEl] }));
                    setSelectedElId(newEl.id);
                    setToolMode('select');
                };
                probe.src = generatedDataUrl;
            }

            setAiImageStatus(`✅ ¡Imagen creada con ${usedEngineLabel} y aplicada a la placa!`);
            setTimeout(() => setAiImageStatus(''), 4000);
        } catch (err) {
            alert(`Generador de Imágenes IA:\n${err.message}`);
            setAiImageStatus('');
        } finally {
            setIsGeneratingAiImage(false);
        }
    };

    // ========================================================================
    // DESCARGA EN PNG DE ALTA RESOLUCIÓN (UNA PLACA O TODO EL CARRUSEL)
    // ========================================================================
    const exportSlideAsPng = async (slide, indexLabel = 1) => {
        const off = document.createElement('canvas');
        off.width = currentFormat.width;
        off.height = currentFormat.height;
        const octx = off.getContext('2d');

        // Asegurar que la imagen de fondo (si existe) y las capas estén cargadas
        const sourcesToEnsure = [
            ...(slide.bgImageSrc ? [slide.bgImageSrc] : []),
            ...slide.elements.filter(el => el.type === 'image' && el.src).map(el => el.src)
        ];
        for (const src of sourcesToEnsure) {
            if (!imageCacheRef.current[src]?.complete) {
                await new Promise((resolve) => {
                    const im = new window.Image();
                    im.crossOrigin = 'anonymous';
                    im.onload = () => {
                        imageCacheRef.current[src] = im;
                        resolve();
                    };
                    im.onerror = resolve;
                    im.src = src;
                });
            }
        }

        drawSlideToCanvas(octx, slide, currentFormat, false);
        const dataUrl = off.toDataURL('image/png', 1.0);
        const link = document.createElement('a');
        link.download = `rooster-${formatKey}-placa-${indexLabel}.png`;
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleDownloadCurrent = async () => {
        if (!activeSlide) return;
        setIsExporting(true);
        try {
            await exportSlideAsPng(activeSlide, activeSlideIdx + 1);
        } finally {
            setIsExporting(false);
        }
    };

    const handleDownloadAllCarousel = async () => {
        setIsExporting(true);
        try {
            for (let i = 0; i < slides.length; i++) {
                await exportSlideAsPng(slides[i], i + 1);
                await new Promise(r => setTimeout(r, 280));
            }
        } finally {
            setIsExporting(false);
        }
    };

    const selectedDay = weekPlan?.days?.[selectedDayIdx] || null;

    return (
        <div style={{ color: 'white' }}>
            {/* ENCABEZADO Y CAMBIO ENTRE PLANIFICADOR SEMANAL Y MINI EDITOR */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '1.5rem',
                background: '#111c2d',
                padding: '1.25rem 1.5rem',
                borderRadius: '14px',
                border: '1px solid rgba(255, 213, 0, 0.25)'
            }}>
                <div>
                    <h2 style={{ margin: 0, color: '#FFD500', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.45rem' }}>
                        <Sparkles size={22} /> Estudio de Redes Rooster
                    </h2>
                    <p style={{ margin: '4px 0 0 0', color: '#9ca3af', fontSize: '0.88rem' }}>
                        Planificá toda tu semana en 1 clic y diseñá historias, posteos o carruseles con la identidad oficial de Rooster.
                    </p>
                </div>

                <div style={{ display: 'flex', gap: '8px', background: '#0a121e', padding: '5px', borderRadius: '10px', border: '1px solid #1f2937' }}>
                    <button
                        type="button"
                        onClick={() => setSubTab('planner')}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '9px 16px',
                            borderRadius: '8px',
                            border: 'none',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            fontSize: '0.88rem',
                            background: subTab === 'planner' ? '#FFD500' : 'transparent',
                            color: subTab === 'planner' ? '#0A1929' : '#d1d5db'
                        }}
                    >
                        <Calendar size={16} /> Planificador Semanal
                    </button>
                    <button
                        type="button"
                        onClick={() => setSubTab('editor')}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '9px 16px',
                            borderRadius: '8px',
                            border: 'none',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            fontSize: '0.88rem',
                            background: subTab === 'editor' ? '#FFD500' : 'transparent',
                            color: subTab === 'editor' ? '#0A1929' : '#d1d5db'
                        }}
                    >
                        <Wand2 size={16} /> Mini Editor & Post Rápido
                    </button>
                </div>
            </div>

            {/* ============================================================== */}
            {/* VISTA 1: PLANIFICADOR SEMANAL (SWITCH BANCO PROPIO / GEMINI)    */}
            {/* ============================================================== */}
            {subTab === 'planner' && (
                <div>
                    {/* Barra de configuración de generación */}
                    <div style={{
                        background: '#162235',
                        borderRadius: '14px',
                        padding: '1.25rem',
                        border: '1px solid #26354d',
                        marginBottom: '1.5rem'
                    }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.2rem', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                            {/* SWITCH DE MOTOR */}
                            <div>
                                <label style={{ display: 'block', fontSize: '0.78rem', color: '#9ca3af', marginBottom: '6px', fontWeight: 'bold', letterSpacing: '0.5px' }}>
                                    MOTOR DE GENERACIÓN (ELEGÍ ANTES DE GENERAR):
                                </label>
                                <div style={{ display: 'inline-flex', background: '#0b1320', padding: '4px', borderRadius: '10px', border: '1px solid #2d3f59' }}>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEngineMode('smart_bank');
                                            persistSocialSettings(undefined, 'smart_bank');
                                        }}
                                        style={{
                                            padding: '8px 14px',
                                            borderRadius: '7px',
                                            border: 'none',
                                            cursor: 'pointer',
                                            fontWeight: 'bold',
                                            fontSize: '0.84rem',
                                            background: engineMode === 'smart_bank' ? '#FFD500' : 'transparent',
                                            color: engineMode === 'smart_bank' ? '#0A1929' : '#cbd5e1'
                                        }}
                                    >
                                        🧠 Banco Inteligente Propio ($0)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEngineMode('gemini');
                                            persistSocialSettings(undefined, 'gemini');
                                        }}
                                        style={{
                                            padding: '8px 14px',
                                            borderRadius: '7px',
                                            border: 'none',
                                            cursor: 'pointer',
                                            fontWeight: 'bold',
                                            fontSize: '0.84rem',
                                            background: engineMode === 'gemini' ? '#38bdf8' : 'transparent',
                                            color: engineMode === 'gemini' ? '#081426' : '#cbd5e1'
                                        }}
                                    >
                                        ✨ Gemini IA
                                    </button>
                                </div>
                            </div>

                            {/* TEMÁTICA O ENFOQUE OPCIONAL */}
                            <div style={{ flex: 1, minWidth: '250px' }}>
                                <label style={{ display: 'block', fontSize: '0.78rem', color: '#9ca3af', marginBottom: '6px', fontWeight: 'bold' }}>
                                    ENFOQUE DE ESTA SEMANA (OPCIONAL):
                                </label>
                                <input
                                    type="text"
                                    value={weekFocus}
                                    onChange={(e) => setWeekFocus(e.target.value)}
                                    placeholder="Ej: Inscripciones Cerámica y Manga, RoosterDraw, tips de retrato..."
                                    style={{
                                        width: '100%',
                                        padding: '10px 12px',
                                        borderRadius: '8px',
                                        background: '#0b1320',
                                        border: '1px solid #334155',
                                        color: 'white',
                                        fontSize: '0.88rem'
                                    }}
                                />
                            </div>

                            {/* BOTÓN GENERAR SEMANA */}
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <button
                                    type="button"
                                    disabled={loadingPlan}
                                    onClick={() => {
                                        const next = weekSeed + 1;
                                        setWeekSeed(next);
                                        handleGenerateWeek(next, engineMode);
                                    }}
                                    className="btn btn-primary"
                                    style={{
                                        padding: '10px 18px',
                                        fontWeight: '800',
                                        borderRadius: '8px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px'
                                    }}
                                >
                                    <Sparkles size={17} />
                                    {loadingPlan ? (loadingStep || 'Generando semana...') : 'Generar Semana Completa'}
                                </button>
                            </div>
                        </div>

                        {/* SELECTOR DE ENFOQUE EDITORIAL (100% VALOR ORGÁNICO VS MIX CON TALLERES) */}
                        <div style={{ marginTop: '1rem', paddingTop: '0.9rem', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                            <span style={{ fontSize: '0.77rem', color: '#9ca3af', fontWeight: 'bold', marginRight: '4px' }}>
                                📚 ESTILO DEL CONTENIDO:
                            </span>
                            <button
                                type="button"
                                onClick={() => setContentStyle('pure_value')}
                                style={{
                                    padding: '6px 12px',
                                    borderRadius: '7px',
                                    border: contentStyle === 'pure_value' ? '1px solid #4ade80' : '1px solid #334155',
                                    background: contentStyle === 'pure_value' ? 'rgba(74, 222, 128, 0.14)' : '#0b1320',
                                    color: contentStyle === 'pure_value' ? '#4ade80' : '#cbd5e1',
                                    fontSize: '0.79rem',
                                    fontWeight: contentStyle === 'pure_value' ? 'bold' : 'normal',
                                    cursor: 'pointer'
                                }}
                            >
                                🌱 100% Valor Orgánico (Pura educación/cultura, cero venta)
                            </button>
                            <button
                                type="button"
                                onClick={() => setContentStyle('balanced')}
                                style={{
                                    padding: '6px 12px',
                                    borderRadius: '7px',
                                    border: contentStyle === 'balanced' ? '1px solid #FFD500' : '1px solid #334155',
                                    background: contentStyle === 'balanced' ? 'rgba(255, 213, 0, 0.15)' : '#0b1320',
                                    color: contentStyle === 'balanced' ? '#FFD500' : '#cbd5e1',
                                    fontSize: '0.79rem',
                                    fontWeight: contentStyle === 'balanced' ? 'bold' : 'normal',
                                    cursor: 'pointer'
                                }}
                            >
                                ⚖️ Mix 85% Valor + 1 día difusión suave de Talleres
                            </button>
                        </div>

                        {/* SELECTOR DE LOS 4 DISEÑOS DE FONDO (Ideal tanto para Banco Propio como para Gemini) */}
                        <div style={{ marginTop: '1rem', paddingTop: '0.9rem', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                            <span style={{ fontSize: '0.77rem', color: '#9ca3af', fontWeight: 'bold', marginRight: '4px' }}>
                                🎨 DISEÑO DE FONDO DE LAS PLACAS:
                            </span>
                            {[
                                { id: 'alternate', label: '🔄 Alternar los 4 diseños en la semana' },
                                { id: 'waves', label: '🌊 1. Ondas Fluidas' },
                                { id: 'frame', label: '🖼️ 2. Marco Editorial' },
                                { id: 'strokes', label: '🖌️ 3. Pinceladas Artísticas' },
                                { id: 'sketch', label: '📐 4. Boceto & Líneas' }
                            ].map(opt => (
                                <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => setPlannerBgMode(opt.id)}
                                    style={{
                                        padding: '6px 11px',
                                        borderRadius: '7px',
                                        border: plannerBgMode === opt.id ? '1px solid #FFD500' : '1px solid #334155',
                                        background: plannerBgMode === opt.id ? 'rgba(255,213,0,0.16)' : '#0b1320',
                                        color: plannerBgMode === opt.id ? '#FFD500' : '#cbd5e1',
                                        fontSize: '0.78rem',
                                        fontWeight: plannerBgMode === opt.id ? 'bold' : 'normal',
                                        cursor: 'pointer'
                                    }}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>

                        {/* Configuración permanente de API Key si eligió Gemini IA */}
                        {engineMode === 'gemini' && (
                            <div style={{ marginTop: '1rem', paddingTop: '0.9rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                                    <span style={{ fontSize: '0.82rem', color: geminiKey.trim() ? '#4ade80' : '#7dd3fc' }}>
                                        {geminiKey.trim()
                                            ? (keyMemorized
                                                ? '🔒 API Key de Gemini memorizada permanentemente en tu cuenta (no hace falta volver a ingresarla).'
                                                : '✅ API Key lista. Tocá "Guardar y Memorizar" para que quede grabada en todos tus dispositivos.')
                                            : '✨ Modo Gemini IA activo. Pegá tu API Key una sola vez y tocá "Guardar y Memorizar".'}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => setShowKeyInput(!showKeyInput)}
                                        style={{ background: 'none', border: '1px solid #38bdf8', color: '#38bdf8', padding: '4px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.78rem' }}
                                    >
                                        {showKeyInput ? 'Ocultar' : (geminiKey.trim() ? '🔑 Cambiar API Key' : '🔑 Configurar API Key Gratuita')}
                                    </button>
                                </div>
                                {(showKeyInput || !geminiKey.trim()) && (
                                    <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
                                        <input
                                            type="password"
                                            value={geminiKey}
                                            onChange={(e) => {
                                                const val = e.target.value;
                                                setGeminiKey(val);
                                                setKeyMemorized(false);
                                                if (typeof window !== 'undefined') {
                                                    localStorage.setItem('rooster_gemini_api_key', val.trim());
                                                }
                                            }}
                                            placeholder="Pegá tu API Key de aistudio.google.com (AIzaSy...)"
                                            style={{ flex: 1, minWidth: '240px', padding: '8px 12px', borderRadius: '6px', background: '#0b1320', border: '1px solid #38bdf8', color: 'white', fontSize: '0.85rem' }}
                                        />
                                        <button
                                            type="button"
                                            disabled={isSavingKey || !geminiKey.trim()}
                                            onClick={() => persistSocialSettings(geminiKey, 'gemini')}
                                            style={{
                                                padding: '8px 14px',
                                                borderRadius: '6px',
                                                border: 'none',
                                                background: '#10b981',
                                                color: '#052e16',
                                                fontWeight: '800',
                                                fontSize: '0.82rem',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            {isSavingKey ? 'Guardando...' : '💾 Guardar y Memorizar'}
                                        </button>
                                        <a
                                            href="https://aistudio.google.com/app/apikey"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ padding: '8px 12px', borderRadius: '6px', background: 'rgba(56,189,248,0.15)', color: '#7dd3fc', fontSize: '0.82rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
                                        >
                                            Obtener clave gratis ↗
                                        </a>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Resumen de la semana + Selector de los 7 días */}
                    {weekPlan && (
                        <div>
                            <div style={{ marginBottom: '1rem', padding: '10px 14px', background: 'rgba(255, 213, 0, 0.08)', borderLeft: '4px solid #FFD500', borderRadius: '6px', fontSize: '0.88rem', color: '#e5e7eb' }}>
                                <strong>Estrategia ({weekPlan.source === 'gemini' ? '✨ Gemini IA' : '🧠 Banco Inteligente Rooster'}):</strong> {weekPlan.weekSummary}
                            </div>

                            {/* Pestañas Lunes a Domingo */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '8px', marginBottom: '1.25rem' }}>
                                {weekPlan.days.map((d, idx) => (
                                    <button
                                        key={d.day}
                                        type="button"
                                        onClick={() => setSelectedDayIdx(idx)}
                                        style={{
                                            padding: '10px 12px',
                                            borderRadius: '10px',
                                            cursor: 'pointer',
                                            textAlign: 'left',
                                            border: selectedDayIdx === idx ? '2px solid #FFD500' : '1px solid #283548',
                                            background: selectedDayIdx === idx ? 'rgba(255, 213, 0, 0.14)' : '#152033',
                                            color: 'white'
                                        }}
                                    >
                                        <div style={{ fontWeight: '800', color: selectedDayIdx === idx ? '#FFD500' : '#fff', fontSize: '0.95rem' }}>
                                            {d.day}
                                        </div>
                                        <div style={{ fontSize: '0.72rem', color: '#9ca3af', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {d.post?.category}
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* Detalle del día seleccionado */}
                            {selectedDay && (
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.25rem' }}>
                                    {/* COLUMNA IZQUIERDA: POST / CARRUSEL DEL DÍA */}
                                    <div style={{ background: '#152033', borderRadius: '14px', padding: '1.4rem', border: '1px solid #283548' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '8px' }}>
                                            <span style={{ background: 'rgba(255,213,0,0.15)', color: '#FFD500', padding: '4px 10px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                                                {selectedDay.post.category} • {selectedDay.post.recommendedFormat === 'carousel' ? `CARRUSEL (${selectedDay.post.slides?.length || 1} PLACAS)` : 'POST FEED'}
                                            </span>
                                            <span style={{ fontSize: '0.76rem', color: '#93c5fd', background: 'rgba(59,130,246,0.12)', padding: '3px 9px', borderRadius: '6px' }}>
                                                Fondo: {BG_DESIGNS.find(d => d.id === getDesignForDay(selectedDayIdx))?.shortName || 'Ondas'} • {(/cer[aá]m/i.test(`${selectedDay.post.category} ${selectedDay.post.title}`) || selectedDay.post.theme === 'ceramic') ? '🏺 Paleta Cerámica' : '🐓 Paleta Rooster'}
                                            </span>
                                        </div>

                                        <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.25rem', color: 'white' }}>
                                            {selectedDay.post.title}
                                        </h3>

                                        {/* Vista previa rápida de las placas */}
                                        <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '10px', marginBottom: '1rem' }}>
                                            {(selectedDay.post.slides || []).map((sl, sIdx) => (
                                                <div
                                                    key={sIdx}
                                                    style={{
                                                        minWidth: '175px',
                                                        maxWidth: '195px',
                                                        background: selectedDay.post.theme === 'ceramic' ? '#0e0e0e' : '#0A192F',
                                                        border: '1px solid rgba(255,213,0,0.3)',
                                                        borderRadius: '10px',
                                                        padding: '12px',
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        justifyContent: 'space-between',
                                                        minHeight: '190px'
                                                    }}
                                                >
                                                    <span style={{ fontSize: '0.68rem', color: '#FFD500', fontWeight: 'bold' }}>
                                                        PLACA {sIdx + 1} {sl.badge ? `• ${sl.badge}` : ''}
                                                    </span>
                                                    <div style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: '1.25rem', lineHeight: 1.08, margin: '8px 0', color: 'white', letterSpacing: '0.5px' }}>
                                                        {(sl.headline || sl.subtext || '').replace(/\*/g, '')}
                                                    </div>
                                                    <span style={{ fontSize: '0.68rem', color: '#9ca3af' }}>
                                                        {sl.isOutro ? '💛 Cierre IG' : '🐓 Rooster'}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Botones para abrir en el Editor en el formato deseado */}
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1.2rem' }}>
                                            <button
                                                type="button"
                                                onClick={() => loadPostIntoEditor(selectedDay.post)}
                                                className="btn btn-primary"
                                                style={{ flex: 1, fontWeight: '800', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '10px 14px', borderRadius: '8px' }}
                                            >
                                                <Wand2 size={16} /> Diseñar y Descargar Placas
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => loadPostIntoEditor(selectedDay.post, 'story')}
                                                className="btn btn-outline"
                                                style={{ padding: '10px 12px', borderRadius: '8px', fontSize: '0.82rem' }}
                                                title="Adaptar este post a formato Historia 1080x1920"
                                            >
                                                📱 Abrir como Historia
                                            </button>
                                        </div>

                                        {/* Texto (Caption + Hashtags) listo para copiar */}
                                        <div style={{ background: '#0b1320', borderRadius: '10px', padding: '12px', border: '1px solid #233044' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                                                <span style={{ fontSize: '0.76rem', color: '#9ca3af', fontWeight: 'bold' }}>TEXTO + HASHTAGS PARA META BUSINESS:</span>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        const fullText = `${selectedDay.post.caption}\n\n${selectedDay.post.hashtags}`;
                                                        navigator.clipboard.writeText(fullText);
                                                        setCopiedCaptionIdx(selectedDayIdx);
                                                        setTimeout(() => setCopiedCaptionIdx(null), 2000);
                                                    }}
                                                    style={{ background: 'rgba(255,213,0,0.15)', border: '1px solid #FFD500', color: '#FFD500', borderRadius: '6px', padding: '4px 10px', fontSize: '0.76rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold' }}
                                                >
                                                    {copiedCaptionIdx === selectedDayIdx ? <><Check size={13} /> ¡Copiado!</> : <><Copy size={13} /> Copiar Texto</>}
                                                </button>
                                            </div>
                                            <p style={{ whiteSpace: 'pre-wrap', fontSize: '0.85rem', color: '#e5e7eb', lineHeight: 1.5, margin: '0 0 8px 0' }}>
                                                {selectedDay.post.caption}
                                            </p>
                                            <p style={{ fontSize: '0.78rem', color: '#60a5fa', margin: 0 }}>
                                                {selectedDay.post.hashtags}
                                            </p>
                                        </div>
                                    </div>

                                    {/* COLUMNA DERECHA: 2 A 5 HISTORIAS DIARIAS */}
                                    <div style={{ background: '#152033', borderRadius: '14px', padding: '1.4rem', border: '1px solid #283548' }}>
                                        <h3 style={{ margin: '0 0 0.4rem 0', fontSize: '1.15rem', color: '#FFD500' }}>
                                            📲 Ideas de Historias para el {selectedDay.day}
                                        </h3>
                                        <p style={{ margin: '0 0 1rem 0', fontSize: '0.83rem', color: '#9ca3af' }}>
                                            Subí entre 2 y 4 de estas alternativas durante el día para mantener activo el algoritmo. Con 1 clic podés generar la placa 1080×1920.
                                        </p>

                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                            {(selectedDay.stories || []).map((st, stIdx) => (
                                                <div
                                                    key={stIdx}
                                                    style={{
                                                        background: '#0b1320',
                                                        border: '1px solid #233044',
                                                        borderRadius: '10px',
                                                        padding: '12px',
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        alignItems: 'center',
                                                        gap: '12px'
                                                    }}
                                                >
                                                    <div style={{ flex: 1 }}>
                                                        <span style={{ display: 'inline-block', fontSize: '0.7rem', fontWeight: 'bold', color: '#FFD500', background: 'rgba(255,213,0,0.12)', padding: '2px 8px', borderRadius: '4px', marginBottom: '5px' }}>
                                                            HISTORIA #{stIdx + 1} • {st.type}
                                                        </span>
                                                        <p style={{ margin: 0, fontSize: '0.86rem', color: '#e5e7eb', lineHeight: 1.45 }}>
                                                            {st.text}
                                                        </p>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        onClick={() => loadStoryIdeaIntoEditor(st, stIdx)}
                                                        style={{
                                                            background: '#1e293b',
                                                            border: '1px solid rgba(255,213,0,0.4)',
                                                            color: '#FFD500',
                                                            padding: '8px 12px',
                                                            borderRadius: '8px',
                                                            cursor: 'pointer',
                                                            fontSize: '0.78rem',
                                                            fontWeight: 'bold',
                                                            whiteSpace: 'nowrap'
                                                        }}
                                                    >
                                                        🎨 Crear Placa
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* ============================================================== */}
            {/* VISTA 2: MINI EDITOR VISUAL INTERACTIVO + TABLETA + SIN FONDO  */}
            {/* ============================================================== */}
            {subTab === 'editor' && (
                <div>
                    {/* Barra de Plantillas Rápidas Aisladas (1 Clic) */}
                    <div style={{
                        background: '#152033',
                        padding: '0.9rem 1.1rem',
                        borderRadius: '12px',
                        border: '1px solid #283548',
                        marginBottom: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        flexWrap: 'wrap'
                    }}>
                        <span style={{ fontSize: '0.78rem', color: '#9ca3af', fontWeight: 'bold', marginRight: '4px' }}>
                            ⚡ PLANTILLAS RÁPIDAS:
                        </span>
                        <button type="button" onClick={() => applyQuickTemplate('closed_notice')} style={quickBtnStyle}>
                            📢 Aviso / Hoy Cerrado
                        </button>
                        <button type="button" onClick={() => applyQuickTemplate('quote_rooster')} style={quickBtnStyle}>
                            💬 Frase Rooster
                        </button>
                        <button type="button" onClick={() => applyQuickTemplate('ceramic_dark')} style={quickBtnStyle}>
                            🏺 Cerámica (Oscuro)
                        </button>
                        <button type="button" onClick={() => applyQuickTemplate('editorial_photo')} style={quickBtnStyle}>
                            🖼️ Foto + Papel Rasgado
                        </button>
                        <button type="button" onClick={() => applyQuickTemplate('carousel_4')} style={quickBtnStyle}>
                            📑 Carrusel 4 Placas + Cierre
                        </button>
                        <button type="button" onClick={() => applyQuickTemplate('blank')} style={quickBtnStyle}>
                            ⬜ Placa Limpia
                        </button>
                    </div>

                    {/* Barra Superior del Editor: Formato, Carrusel de Placas y Botón Descargar */}
                    <div style={{
                        background: '#152033',
                        padding: '0.9rem 1.1rem',
                        borderRadius: '12px',
                        border: '1px solid #283548',
                        marginBottom: '1rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '12px'
                    }}>
                        {/* Selector Formato */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                            <span style={{ fontSize: '0.78rem', color: '#9ca3af', fontWeight: 'bold' }}>FORMATO:</span>
                            {Object.values(FORMATS).map(f => (
                                <button
                                    key={f.id}
                                    type="button"
                                    onClick={() => handleFormatChange(f.id)}
                                    style={{
                                        padding: '6px 11px',
                                        borderRadius: '7px',
                                        border: formatKey === f.id ? '1px solid #FFD500' : '1px solid #334155',
                                        background: formatKey === f.id ? 'rgba(255,213,0,0.16)' : '#0b1320',
                                        color: formatKey === f.id ? '#FFD500' : '#cbd5e1',
                                        fontSize: '0.8rem',
                                        fontWeight: formatKey === f.id ? 'bold' : 'normal',
                                        cursor: 'pointer'
                                    }}
                                >
                                    {f.label}
                                </button>
                            ))}
                        </div>

                        {/* Botones de Descarga PNG */}
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            <button
                                type="button"
                                disabled={isExporting}
                                onClick={handleDownloadCurrent}
                                className="btn btn-primary"
                                style={{ padding: '8px 15px', borderRadius: '8px', fontWeight: '800', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}
                            >
                                <Download size={16} />
                                {slides.length > 1 ? `Descargar Placa ${activeSlideIdx + 1} (PNG)` : 'Descargar Imagen (PNG)'}
                            </button>

                            {slides.length > 1 && (
                                <button
                                    type="button"
                                    disabled={isExporting}
                                    onClick={handleDownloadAllCarousel}
                                    style={{
                                        padding: '8px 14px',
                                        borderRadius: '8px',
                                        background: '#10b981',
                                        color: '#052e16',
                                        border: 'none',
                                        fontWeight: '800',
                                        fontSize: '0.85rem',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px'
                                    }}
                                >
                                    <Download size={16} /> Descargar Todo ({slides.length} PNGs)
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Navegador de Placas (para Carruseles o múltiples opciones) */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '1rem',
                        overflowX: 'auto',
                        paddingBottom: '4px'
                    }}>
                        {slides.map((sl, idx) => (
                            <button
                                key={sl.id}
                                type="button"
                                onClick={() => { setActiveSlideIdx(idx); setSelectedElId(null); }}
                                style={{
                                    padding: '7px 14px',
                                    borderRadius: '8px',
                                    border: activeSlideIdx === idx ? '2px solid #FFD500' : '1px solid #334155',
                                    background: activeSlideIdx === idx ? '#FFD500' : '#152033',
                                    color: activeSlideIdx === idx ? '#0A1929' : '#e5e7eb',
                                    fontWeight: 'bold',
                                    fontSize: '0.82rem',
                                    cursor: 'pointer',
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                Placa {idx + 1}
                            </button>
                        ))}
                        <button
                            type="button"
                            onClick={() => {
                                const nextSlide = buildSlideFromSpec(
                                    { badge: `PASO ${slides.length + 1}`, headline: 'ESCRIBÍ TU\n*IDEA CLAVE*\nACÁ', showLogo: false },
                                    formatKey,
                                    'classic',
                                    slides.length,
                                    slides.length + 1
                                );
                                setSlides(prev => [...prev, nextSlide]);
                                setActiveSlideIdx(slides.length);
                                if (formatKey !== 'carousel' && formatKey !== 'story') setFormatKey('carousel');
                            }}
                            style={{ padding: '7px 12px', borderRadius: '8px', border: '1px dashed #FFD500', background: 'transparent', color: '#FFD500', fontSize: '0.8rem', cursor: 'pointer', whiteSpace: 'nowrap' }}
                        >
                            + Agregar Placa
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                const outro = buildSlideFromSpec(
                                    { isOutro: true, showSocialIcons: true, showLogo: true },
                                    formatKey,
                                    'royal',
                                    slides.length,
                                    slides.length + 1
                                );
                                setSlides(prev => [...prev, outro]);
                                setActiveSlideIdx(slides.length);
                            }}
                            style={{ padding: '7px 12px', borderRadius: '8px', border: '1px dashed #60a5fa', background: 'transparent', color: '#93c5fd', fontSize: '0.8rem', cursor: 'pointer', whiteSpace: 'nowrap' }}
                        >
                            + Placa Final "Guardá / Compartí"
                        </button>
                        {slides.length > 1 && (
                            <button
                                type="button"
                                onClick={() => {
                                    setSlides(prev => prev.filter((_, i) => i !== activeSlideIdx));
                                    setActiveSlideIdx(Math.max(0, activeSlideIdx - 1));
                                    setSelectedElId(null);
                                }}
                                style={{ padding: '7px 10px', borderRadius: '8px', border: '1px solid #ef4444', background: 'transparent', color: '#ef4444', fontSize: '0.78rem', cursor: 'pointer', whiteSpace: 'nowrap' }}
                            >
                                🗑️ Quitar Placa {activeSlideIdx + 1}
                            </button>
                        )}
                    </div>

                    {/* GRILLA PRINCIPAL DEL MINI EDITOR: LIENZO A LA IZQUIERDA + CONTROLES A LA DERECHA */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(310px, 500px) 1fr', gap: '1.5rem', alignItems: 'start' }}>
                        {/* ZONA DEL LIENZO INTERACTIVO */}
                        <div style={{
                            background: '#0b121e',
                            border: '1px solid #26354d',
                            borderRadius: '16px',
                            padding: '1rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center'
                        }}>
                            {/* Selector Modo Cursor vs Tableta Gráfica */}
                            <div style={{ display: 'flex', gap: '6px', marginBottom: '10px', width: '100%', justifyContent: 'center', flexWrap: 'wrap' }}>
                                <button
                                    type="button"
                                    onClick={() => setToolMode('select')}
                                    style={{
                                        padding: '6px 12px',
                                        borderRadius: '7px',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: '0.8rem',
                                        fontWeight: 'bold',
                                        background: toolMode === 'select' ? '#FFD500' : '#1e293b',
                                        color: toolMode === 'select' ? '#0A1929' : '#cbd5e1'
                                    }}
                                >
                                    🖱️ Mover / Rotar / Tamaño
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setToolMode('draw'); setSelectedElId(null); }}
                                    style={{
                                        padding: '6px 12px',
                                        borderRadius: '7px',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: '0.8rem',
                                        fontWeight: 'bold',
                                        background: toolMode === 'draw' ? '#38bdf8' : '#1e293b',
                                        color: toolMode === 'draw' ? '#081426' : '#cbd5e1',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '5px'
                                    }}
                                >
                                    <PenTool size={14} /> Dibujar (Tableta)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setToolMode('erase'); setSelectedElId(null); }}
                                    style={{
                                        padding: '6px 12px',
                                        borderRadius: '7px',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: '0.8rem',
                                        fontWeight: 'bold',
                                        background: toolMode === 'erase' ? '#f43f5e' : '#1e293b',
                                        color: 'white',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '5px'
                                    }}
                                >
                                    <Eraser size={14} /> Goma
                                </button>
                            </div>

                            {/* Controles rápidos de pincel cuando está en modo Dibujo/Tableta */}
                            {(toolMode === 'draw' || toolMode === 'erase') && (
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    background: '#152033',
                                    padding: '8px 12px',
                                    borderRadius: '8px',
                                    marginBottom: '10px',
                                    flexWrap: 'wrap',
                                    width: '100%',
                                    justifyContent: 'center'
                                }}>
                                    {toolMode === 'draw' && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                            {['#FFD500', '#FFFFFF', '#0A1929', '#38bdf8', '#ef4444'].map(c => (
                                                <button
                                                    key={c}
                                                    type="button"
                                                    onClick={() => setBrushColor(c)}
                                                    style={{
                                                        width: '22px',
                                                        height: '22px',
                                                        borderRadius: '50%',
                                                        background: c,
                                                        border: brushColor === c ? '2px solid white' : '1px solid #475569',
                                                        cursor: 'pointer'
                                                    }}
                                                />
                                            ))}
                                            <input type="color" value={brushColor} onChange={e => setBrushColor(e.target.value)} style={{ width: '26px', height: '24px', border: 'none', background: 'none', cursor: 'pointer' }} />
                                        </div>
                                    )}
                                    <label style={{ fontSize: '0.75rem', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                        Grosor:
                                        <input type="range" min="2" max="60" value={brushSize} onChange={e => setBrushSize(Number(e.target.value))} style={{ width: '75px' }} />
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() => updateActiveSlide(sl => ({ ...sl, strokes: (sl.strokes || []).slice(0, -1) }))}
                                        style={{ background: '#334155', border: 'none', color: 'white', padding: '4px 8px', borderRadius: '5px', fontSize: '0.75rem', cursor: 'pointer' }}
                                    >
                                        ↩ Deshacer
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => updateActiveSlide(sl => ({ ...sl, strokes: [] }))}
                                        style={{ background: 'rgba(239,68,68,0.2)', border: '1px solid #ef4444', color: '#fca5a5', padding: '4px 8px', borderRadius: '5px', fontSize: '0.75rem', cursor: 'pointer' }}
                                    >
                                        Limpiar trazos
                                    </button>
                                </div>
                            )}

                            {/* Aviso flotante de atajos (Ctrl+C, Ctrl+X, Ctrl+V, Ctrl+Z) */}
                            {shortcutToast && (
                                <div style={{
                                    marginBottom: '8px',
                                    padding: '5px 12px',
                                    borderRadius: '999px',
                                    background: 'rgba(255, 213, 0, 0.16)',
                                    border: '1px solid rgba(255, 213, 0, 0.5)',
                                    color: '#FFD500',
                                    fontSize: '0.78rem',
                                    fontWeight: 'bold'
                                }}>
                                    {shortcutToast}
                                </div>
                            )}

                            {/* EL CANVAS HD */}
                            <div style={{
                                width: '100%',
                                maxWidth: formatKey === 'story' ? '360px' : '440px',
                                boxShadow: '0 18px 45px rgba(0,0,0,0.6)',
                                borderRadius: '10px',
                                overflow: 'hidden',
                                border: '1px solid rgba(255,255,255,0.12)'
                            }}>
                                <canvas
                                    ref={canvasRef}
                                    width={currentFormat.width}
                                    height={currentFormat.height}
                                    onPointerDown={handlePointerDown}
                                    onPointerMove={handlePointerMove}
                                    onPointerUp={handlePointerUp}
                                    onPointerCancel={handlePointerUp}
                                    style={{
                                        width: '100%',
                                        height: 'auto',
                                        display: 'block',
                                        touchAction: 'none',
                                        cursor: toolMode === 'select' ? 'grab' : 'crosshair'
                                    }}
                                />
                            </div>

                            <span style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '8px', textAlign: 'center' }}>
                                {toolMode === 'select'
                                    ? '💡 Arrastrá cualquier texto o imagen para moverlo. Usá el círculo blanco para cambiar tamaño y el círculo ↻ para rotar.'
                                    : '✏️ Modo dibujo activo: usá tu tableta gráfica o mouse directamente sobre la placa (soporta presión del lápiz).'}
                            </span>

                            {/* BOTÓN DE DESCARGA DIRECTO DEBAJO DE LA PLACA (Siempre a la vista sin tener que subir) */}
                            <div style={{ display: 'flex', gap: '8px', marginTop: '14px', width: '100%', justifyContent: 'center', flexWrap: 'wrap' }}>
                                <button
                                    type="button"
                                    disabled={isExporting}
                                    onClick={handleDownloadCurrent}
                                    className="btn btn-primary"
                                    style={{
                                        flex: 1,
                                        minWidth: '210px',
                                        padding: '11px 16px',
                                        borderRadius: '10px',
                                        fontWeight: '800',
                                        fontSize: '0.92rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '8px',
                                        boxShadow: '0 6px 20px rgba(255, 213, 0, 0.25)'
                                    }}
                                >
                                    <Download size={18} />
                                    {isExporting
                                        ? 'Exportando PNG HD...'
                                        : (slides.length > 1 ? `Descargar Placa ${activeSlideIdx + 1} (PNG HD)` : 'Descargar Imagen (PNG HD)')}
                                </button>

                                {slides.length > 1 && (
                                    <button
                                        type="button"
                                        disabled={isExporting}
                                        onClick={handleDownloadAllCarousel}
                                        style={{
                                            padding: '11px 16px',
                                            borderRadius: '10px',
                                            background: '#10b981',
                                            color: '#052e16',
                                            border: 'none',
                                            fontWeight: '800',
                                            fontSize: '0.88rem',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '6px'
                                        }}
                                    >
                                        <Download size={17} /> Bajar las {slides.length} Placas
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* PANEL DERECHO: AGREGAR ELEMENTOS, TEMAS E INSPECTOR DE PROPIEDADES */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {/* 1. AGREGAR ELEMENTOS EN 1 CLIC */}
                            <div style={panelCardStyle}>
                                <h4 style={panelTitleStyle}><Plus size={16} /> Agregar a la Placa</h4>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    <button type="button" onClick={() => addTextLayer(true)} style={addBtnStyle}>
                                        <Type size={15} /> + Titular (Bebas Neue)
                                    </button>
                                    <button type="button" onClick={() => addTextLayer(false)} style={addBtnStyle}>
                                        <Type size={15} /> + Texto Fino (Lane/Raleway)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => addLogoLayer('/images/rooster-logo-transparent.png', 'Logo Rooster PNG', 300, 175)}
                                        style={{ ...addBtnStyle, borderColor: '#FFD500', color: '#FFD500' }}
                                    >
                                        🐓 + Logo Rooster (PNG sin fondo)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => addLogoLayer('/images/roosterdraw-logo.png', 'Logo RoosterDraw', 230, 230)}
                                        style={addBtnStyle}
                                    >
                                        🎨 + Logo RoosterDraw
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        style={{ ...addBtnStyle, background: 'rgba(56,189,248,0.14)', borderColor: '#38bdf8', color: '#7dd3fc' }}
                                    >
                                        <ImageIcon size={15} /> + Adjuntar Imagen / Foto
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const nextOpen = !showAiImagePanel;
                                            setShowAiImagePanel(nextOpen);
                                            if (nextOpen && !aiImagePrompt.trim()) {
                                                suggestPromptFromActiveSlide();
                                            }
                                        }}
                                        style={{
                                            ...addBtnStyle,
                                            background: showAiImagePanel ? '#a855f7' : 'rgba(168, 85, 247, 0.16)',
                                            borderColor: '#c084fc',
                                            color: showAiImagePanel ? '#ffffff' : '#e9d5ff'
                                        }}
                                    >
                                        <Sparkles size={15} /> ✨ Generar Imagen con Google IA
                                    </button>
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        hidden
                                        onChange={(e) => {
                                            if (e.target.files?.[0]) handleImageFile(e.target.files[0]);
                                            e.target.value = '';
                                        }}
                                    />
                                    <button type="button" onClick={addBrushLayer} style={addBtnStyle}>
                                        🖌️ + Mancha / Pincelada
                                    </button>
                                    <button type="button" onClick={addSocialIconsLayer} style={addBtnStyle}>
                                        💛 + Íconos Guardar / Like
                                    </button>
                                </div>

                                {/* PANEL DESPLEGABLE DE GENERACIÓN DE IMÁGENES CON GOOGLE IA */}
                                {showAiImagePanel && (
                                    <div style={{
                                        marginTop: '12px',
                                        padding: '12px',
                                        borderRadius: '10px',
                                        background: '#0b1320',
                                        border: '1px solid rgba(192, 132, 252, 0.45)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '10px'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
                                            <span style={{ fontSize: '0.82rem', fontWeight: 'bold', color: '#e9d5ff' }}>
                                                ✨ Generador de Imágenes IA (100% Gratis • Gemini + Flux Art HD)
                                            </span>
                                            <button
                                                type="button"
                                                onClick={suggestPromptFromActiveSlide}
                                                style={{ background: 'rgba(255,213,0,0.14)', border: '1px solid rgba(255,213,0,0.45)', color: '#FFD500', borderRadius: '6px', padding: '4px 10px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}
                                            >
                                                💡 Sugerir idea según el texto de esta placa
                                            </button>
                                        </div>

                                        {!geminiKey.trim() && (
                                            <input
                                                type="password"
                                                value={geminiKey}
                                                onChange={(e) => {
                                                    setGeminiKey(e.target.value);
                                                    if (typeof window !== 'undefined') {
                                                        localStorage.setItem('rooster_gemini_api_key', e.target.value.trim());
                                                    }
                                                }}
                                                placeholder="Pegá primero tu API Key de Google AI Studio (AIzaSy...)"
                                                style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', background: '#152033', border: '1px solid #38bdf8', color: 'white', fontSize: '0.82rem' }}
                                            />
                                        )}

                                        <textarea
                                            rows={2}
                                            value={aiImagePrompt}
                                            onChange={(e) => setAiImagePrompt(e.target.value)}
                                            placeholder="Describí la foto o ilustración artística que querés generar (ej: Manos modelando una taza de cerámica en estudio oscuro con luz cálida lateral)..."
                                            style={{ width: '100%', padding: '8px 10px', borderRadius: '7px', background: '#152033', border: '1px solid #334155', color: 'white', fontSize: '0.83rem', resize: 'vertical' }}
                                        />

                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                                            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                                <button
                                                    type="button"
                                                    onClick={() => setAiImagePlacement('background')}
                                                    style={{
                                                        padding: '5px 10px',
                                                        borderRadius: '6px',
                                                        border: aiImagePlacement === 'background' ? '1px solid #c084fc' : '1px solid #334155',
                                                        background: aiImagePlacement === 'background' ? 'rgba(192,132,252,0.2)' : '#152033',
                                                        color: aiImagePlacement === 'background' ? '#f3e8ff' : '#9ca3af',
                                                        fontSize: '0.76rem',
                                                        fontWeight: 'bold',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    🌌 Como Fondo Oscurecido (detrás del texto)
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setAiImagePlacement('layer')}
                                                    style={{
                                                        padding: '5px 10px',
                                                        borderRadius: '6px',
                                                        border: aiImagePlacement === 'layer' ? '1px solid #c084fc' : '1px solid #334155',
                                                        background: aiImagePlacement === 'layer' ? 'rgba(192,132,252,0.2)' : '#152033',
                                                        color: aiImagePlacement === 'layer' ? '#f3e8ff' : '#9ca3af',
                                                        fontSize: '0.76rem',
                                                        fontWeight: 'bold',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    🖼️ Como Imagen / Ilustración movible
                                                </button>
                                            </div>

                                            <button
                                                type="button"
                                                disabled={isGeneratingAiImage}
                                                onClick={handleGenerateGoogleImage}
                                                style={{
                                                    padding: '8px 16px',
                                                    borderRadius: '8px',
                                                    border: 'none',
                                                    background: '#a855f7',
                                                    color: 'white',
                                                    fontWeight: '800',
                                                    fontSize: '0.82rem',
                                                    cursor: 'pointer',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '6px'
                                                }}
                                            >
                                                <Sparkles size={15} />
                                                {isGeneratingAiImage ? 'Generando imagen...' : 'Generar e Insertar'}
                                            </button>
                                        </div>

                                        {aiImageStatus && (
                                            <span style={{ fontSize: '0.77rem', color: '#d8b4fe' }}>{aiImageStatus}</span>
                                        )}

                                        {activeSlide?.bgImageSrc && (
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', paddingTop: '6px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                                                <label style={{ fontSize: '0.77rem', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    Oscurecer imagen de fondo ({Math.round((activeSlide.bgImageDim ?? 0.58) * 100)}%):
                                                    <input
                                                        type="range"
                                                        min="0"
                                                        max="88"
                                                        value={Math.round((activeSlide.bgImageDim ?? 0.58) * 100)}
                                                        onChange={(e) => updateActiveSlide(sl => ({ ...sl, bgImageDim: Number(e.target.value) / 100 }))}
                                                        style={{ width: '100px' }}
                                                    />
                                                </label>
                                                <button
                                                    type="button"
                                                    onClick={() => updateActiveSlide(sl => ({ ...sl, bgImageSrc: null }))}
                                                    style={{ background: 'none', border: '1px solid #ef4444', color: '#fca5a5', borderRadius: '6px', padding: '4px 9px', fontSize: '0.74rem', cursor: 'pointer' }}
                                                >
                                                    🗑️ Quitar imagen de fondo
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* 2. INSPECTOR DEL ELEMENTO SELECCIONADO */}
                            {selectedElement ? (
                                <div style={{ ...panelCardStyle, border: '1px solid rgba(255, 213, 0, 0.45)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem', flexWrap: 'wrap', gap: '6px' }}>
                                        <h4 style={{ margin: 0, color: '#FFD500', fontSize: '0.95rem' }}>
                                            ✏️ Editando: {selectedElement.type === 'text' ? 'Texto' : (selectedElement.type === 'image' ? (selectedElement.label || 'Imagen') : 'Elemento Gráfico')}
                                        </h4>
                                        <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                                            <button type="button" onClick={cutSelectedLayer} title="Cortar (Ctrl+X)" style={{ ...iconActionBtn, color: '#FFD500', borderColor: 'rgba(255,213,0,0.45)' }}>
                                                ✂️ Cortar
                                            </button>
                                            <button type="button" onClick={copySelectedLayer} title="Copiar (Ctrl+C)" style={iconActionBtn}>
                                                📋 Copiar
                                            </button>
                                            {hasClipboardLayer && (
                                                <button type="button" onClick={pasteClipboardLayer} title="Pegar arriba de todo (Ctrl+V)" style={{ ...iconActionBtn, color: '#4ade80', borderColor: '#22c55e' }}>
                                                    📥 Pegar
                                                </button>
                                            )}
                                            <button type="button" onClick={() => moveLayerOrder('front')} title="Traer arriba de todas las capas" style={iconActionBtn}>
                                                ⏫ Al Frente
                                            </button>
                                            <button type="button" onClick={() => moveLayerOrder('back')} title="Enviar detrás de todas las capas" style={iconActionBtn}>
                                                ⏬ Al Fondo
                                            </button>
                                            <button type="button" onClick={() => updateElementById(selectedElement.id, { x: currentFormat.width / 2 })} title="Centrar horizontalmente" style={iconActionBtn}>
                                                Centrar
                                            </button>
                                            <button type="button" onClick={() => moveLayerOrder('up')} title="Subir 1 capa" style={iconActionBtn}><ArrowUp size={14} /></button>
                                            <button type="button" onClick={() => moveLayerOrder('down')} title="Bajar 1 capa" style={iconActionBtn}><ArrowDown size={14} /></button>
                                            <button type="button" onClick={deleteSelectedLayer} title="Eliminar (Supr)" style={{ ...iconActionBtn, color: '#f87171', borderColor: '#ef4444' }}><Trash2 size={14} /></button>
                                        </div>
                                    </div>

                                    {/* PROPIEDADES DE TEXTO */}
                                    {selectedElement.type === 'text' && (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                            <div>
                                                <label style={smallLabelStyle}>
                                                    CONTENIDO (Escribí <code>*palabra*</code> entre asteriscos para resaltarla en amarillo u otro color):
                                                </label>
                                                <textarea
                                                    rows={3}
                                                    value={selectedElement.text}
                                                    onChange={(e) => updateElementById(selectedElement.id, { text: e.target.value })}
                                                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', background: '#0b1320', border: '1px solid #334155', color: 'white', fontSize: '0.92rem', resize: 'vertical' }}
                                                />
                                            </div>

                                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
                                                <div>
                                                    <label style={smallLabelStyle}>TIPOGRAFÍA:</label>
                                                    <select
                                                        value={selectedElement.fontFamily}
                                                        onChange={(e) => updateElementById(selectedElement.id, { fontFamily: e.target.value })}
                                                        style={inputSelectStyle}
                                                    >
                                                        {FONT_OPTIONS.map(fo => <option key={fo.value} value={fo.value}>{fo.label}</option>)}
                                                    </select>
                                                </div>

                                                <div>
                                                    <label style={smallLabelStyle}>TAMAÑO ({selectedElement.fontSize}px):</label>
                                                    <input
                                                        type="range"
                                                        min="22"
                                                        max="240"
                                                        value={selectedElement.fontSize}
                                                        onChange={(e) => updateElementById(selectedElement.id, { fontSize: Number(e.target.value) })}
                                                        style={{ width: '100%' }}
                                                    />
                                                </div>

                                                <div>
                                                    <label style={smallLabelStyle}>ROTACIÓN ({selectedElement.rotation || 0}°):</label>
                                                    <input
                                                        type="range"
                                                        min="-180"
                                                        max="180"
                                                        value={selectedElement.rotation || 0}
                                                        onChange={(e) => updateElementById(selectedElement.id, { rotation: Number(e.target.value) })}
                                                        style={{ width: '100%' }}
                                                    />
                                                </div>
                                            </div>

                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
                                                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem' }}>
                                                    Color Texto:
                                                    <input type="color" value={selectedElement.color?.startsWith('#') ? selectedElement.color : '#ffffff'} onChange={(e) => updateElementById(selectedElement.id, { color: e.target.value })} />
                                                </label>
                                                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem' }}>
                                                    Color <code>*Destacado*</code>:
                                                    <input type="color" value={selectedElement.accentColor || '#FFD500'} onChange={(e) => updateElementById(selectedElement.id, { accentColor: e.target.value })} />
                                                </label>

                                                <div style={{ display: 'flex', gap: '4px' }}>
                                                    <button type="button" onClick={() => updateElementById(selectedElement.id, { align: 'left' })} style={{ ...iconActionBtn, background: selectedElement.align === 'left' ? '#FFD500' : '#0b1320', color: selectedElement.align === 'left' ? '#000' : '#fff' }}><AlignLeft size={14} /></button>
                                                    <button type="button" onClick={() => updateElementById(selectedElement.id, { align: 'center' })} style={{ ...iconActionBtn, background: selectedElement.align === 'center' ? '#FFD500' : '#0b1320', color: selectedElement.align === 'center' ? '#000' : '#fff' }}><AlignCenter size={14} /></button>
                                                    <button type="button" onClick={() => updateElementById(selectedElement.id, { align: 'right' })} style={{ ...iconActionBtn, background: selectedElement.align === 'right' ? '#FFD500' : '#0b1320', color: selectedElement.align === 'right' ? '#000' : '#fff' }}><AlignRight size={14} /></button>
                                                </div>

                                                <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', cursor: 'pointer' }}>
                                                    <input type="checkbox" checked={!!selectedElement.uppercase} onChange={(e) => updateElementById(selectedElement.id, { uppercase: e.target.checked })} />
                                                    MAYÚSCULAS
                                                </label>
                                                <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', cursor: 'pointer' }}>
                                                    <input type="checkbox" checked={!!selectedElement.brushBg} onChange={(e) => updateElementById(selectedElement.id, { brushBg: e.target.checked })} />
                                                    Fondo Etiqueta
                                                </label>
                                                <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', cursor: 'pointer' }}>
                                                    <input type="checkbox" checked={!!selectedElement.glow} onChange={(e) => updateElementById(selectedElement.id, { glow: e.target.checked })} />
                                                    Brillo Neón
                                                </label>
                                            </div>
                                        </div>
                                    )}

                                    {/* PROPIEDADES DE IMAGEN / LOGO + QUITAR FONDO */}
                                    {selectedElement.type === 'image' && (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '10px' }}>
                                                <div>
                                                    <label style={smallLabelStyle}>TAMAÑO ({selectedElement.width}px):</label>
                                                    <input
                                                        type="range"
                                                        min="60"
                                                        max="1200"
                                                        value={selectedElement.width}
                                                        onChange={(e) => {
                                                            const nw = Number(e.target.value);
                                                            const ratio = (selectedElement.height || 200) / (selectedElement.width || 200);
                                                            updateElementById(selectedElement.id, { width: nw, height: Math.round(nw * ratio) });
                                                        }}
                                                        style={{ width: '100%' }}
                                                    />
                                                </div>
                                                <div>
                                                    <label style={smallLabelStyle}>ROTACIÓN ({selectedElement.rotation || 0}°):</label>
                                                    <input
                                                        type="range"
                                                        min="-180"
                                                        max="180"
                                                        value={selectedElement.rotation || 0}
                                                        onChange={(e) => updateElementById(selectedElement.id, { rotation: Number(e.target.value) })}
                                                        style={{ width: '100%' }}
                                                    />
                                                </div>
                                                <div>
                                                    <label style={smallLabelStyle}>OPACIDAD ({Math.round((selectedElement.opacity ?? 1) * 100)}%):</label>
                                                    <input
                                                        type="range"
                                                        min="15"
                                                        max="100"
                                                        value={Math.round((selectedElement.opacity ?? 1) * 100)}
                                                        onChange={(e) => updateElementById(selectedElement.id, { opacity: Number(e.target.value) / 100 })}
                                                        style={{ width: '100%' }}
                                                    />
                                                </div>
                                            </div>

                                            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', cursor: 'pointer' }}>
                                                <input
                                                    type="checkbox"
                                                    checked={!!selectedElement.whiteBorder}
                                                    onChange={(e) => updateElementById(selectedElement.id, { whiteBorder: e.target.checked })}
                                                />
                                                Marco blanco estilo foto (como el post del Día del Dibujante)
                                            </label>

                                            {/* HERRAMIENTA INTELIGENTE PARA QUITAR FONDO */}
                                            <div style={{ background: '#0b1320', padding: '10px 12px', borderRadius: '10px', border: '1px solid #283548' }}>
                                                <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#7dd3fc', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                    <Scissors size={14} /> Quitar Fondo Inteligente (100% en navegador)
                                                </div>
                                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeImageBackground('auto')}
                                                        style={{ background: '#0284c7', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 'bold', cursor: 'pointer' }}
                                                    >
                                                        🪄 Quitar Fondo Automático
                                                    </button>
                                                    <label style={{ fontSize: '0.76rem', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                        O borrar color:
                                                        <input type="color" value={bgTargetColor} onChange={e => setBgTargetColor(e.target.value)} />
                                                    </label>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeImageBackground('color')}
                                                        style={{ background: '#1e293b', color: '#7dd3fc', border: '1px solid #38bdf8', padding: '5px 10px', borderRadius: '6px', fontSize: '0.76rem', cursor: 'pointer' }}
                                                    >
                                                        Borrar ese color
                                                    </button>
                                                    <label style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                        Tolerancia:
                                                        <input type="range" min="10" max="120" value={bgTolerance} onChange={e => setBgTolerance(Number(e.target.value))} style={{ width: '70px' }} />
                                                    </label>
                                                    {selectedElement.originalSrc && selectedElement.originalSrc !== selectedElement.src && (
                                                        <button
                                                            type="button"
                                                            onClick={() => updateElementById(selectedElement.id, { src: selectedElement.originalSrc })}
                                                            style={{ background: 'none', border: '1px solid #64748b', color: '#cbd5e1', padding: '4px 8px', borderRadius: '5px', fontSize: '0.74rem', cursor: 'pointer' }}
                                                        >
                                                            <RotateCcw size={12} /> Restaurar original
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* PROPIEDADES DE PINCELADA O ÍCONOS */}
                                    {(selectedElement.type === 'brush' || selectedElement.type === 'social_icons') && (
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem' }}>
                                                Color:
                                                <input type="color" value={selectedElement.color || '#FFD500'} onChange={(e) => updateElementById(selectedElement.id, { color: e.target.value })} />
                                            </label>
                                            <label style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                Ancho:
                                                <input type="range" min="180" max="1050" value={selectedElement.width || 680} onChange={(e) => updateElementById(selectedElement.id, { width: Number(e.target.value) })} />
                                            </label>
                                            <label style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                Rotación:
                                                <input type="range" min="-180" max="180" value={selectedElement.rotation || 0} onChange={(e) => updateElementById(selectedElement.id, { rotation: Number(e.target.value) })} />
                                            </label>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div style={{ ...panelCardStyle, color: '#9ca3af', fontSize: '0.84rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                                    <span>
                                        👆 Tocá cualquier texto, logo o imagen para editarlo. Atajos activos: <code>Ctrl+C</code> (copiar), <code>Ctrl+X</code> (cortar), <code>Ctrl+V</code> (pegar arriba), <code>Ctrl+Z</code> (deshacer) y <code>Supr</code>.
                                    </span>
                                    {hasClipboardLayer && (
                                        <button
                                            type="button"
                                            onClick={pasteClipboardLayer}
                                            style={{
                                                padding: '6px 12px',
                                                borderRadius: '7px',
                                                background: 'rgba(74, 222, 128, 0.16)',
                                                border: '1px solid #4ade80',
                                                color: '#4ade80',
                                                fontWeight: 'bold',
                                                fontSize: '0.8rem',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            📥 Pegar Arriba (Ctrl+V)
                                        </button>
                                    )}
                                </div>
                            )}

                            {/* 3. ESTILO DE FONDO, 4 DISEÑOS INTERCAMBIABLES Y PALETA ROOSTER / CERÁMICA */}
                            {activeSlide && (
                                <div style={panelCardStyle}>
                                    <h4 style={panelTitleStyle}><Layers size={16} /> Paleta de Colores y Diseños de Fondo</h4>

                                    <label style={smallLabelStyle}>1. PALETA DE COLOR (ROOSTER O CERÁMICA):</label>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '12px' }}>
                                        {Object.values(THEMES).map(t => (
                                            <button
                                                key={t.id}
                                                type="button"
                                                onClick={() => updateActiveSlide(sl => ({
                                                    ...sl,
                                                    themeId: t.id,
                                                    bg1: t.bg1,
                                                    bg2: t.bg2,
                                                    patternColor: t.patternColor,
                                                    accentLineColor: t.accentLineColor,
                                                    tornFooter: t.tornFooter
                                                }))}
                                                style={{
                                                    padding: '6px 11px',
                                                    borderRadius: '7px',
                                                    border: activeSlide.bg1 === t.bg1 ? '2px solid #FFD500' : '1px solid #334155',
                                                    background: t.bg1,
                                                    color: t.id === 'yellow' ? '#0A1929' : '#FFD500',
                                                    fontSize: '0.78rem',
                                                    fontWeight: 'bold',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                {t.name}
                                            </button>
                                        ))}
                                    </div>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px', flexWrap: 'wrap', gap: '6px' }}>
                                        <label style={{ ...smallLabelStyle, marginBottom: 0 }}>2. DISEÑO GRÁFICO DEL FONDO (ELEGÍ O ALTERNÁ):</label>
                                        {slides.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setSlides(prev => prev.map((sl, i) => ({
                                                        ...sl,
                                                        bgDesign: ROTATING_DESIGNS[i % ROTATING_DESIGNS.length]
                                                    })));
                                                }}
                                                style={{ background: 'none', border: '1px solid rgba(255,213,0,0.4)', color: '#FFD500', borderRadius: '5px', padding: '2px 8px', fontSize: '0.72rem', cursor: 'pointer' }}
                                            >
                                                🔄 Alternar los 4 diseños en este carrusel
                                            </button>
                                        )}
                                    </div>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '12px' }}>
                                        {BG_DESIGNS.map(d => {
                                            const currentD = activeSlide.bgDesign || (activeSlide.waves ? 'waves' : 'clean');
                                            const isSelected = currentD === d.id;
                                            return (
                                                <button
                                                    key={d.id}
                                                    type="button"
                                                    onClick={() => updateActiveSlide(sl => ({ ...sl, bgDesign: d.id }))}
                                                    style={{
                                                        padding: '6px 11px',
                                                        borderRadius: '7px',
                                                        border: isSelected ? '1px solid #FFD500' : '1px solid #334155',
                                                        background: isSelected ? 'rgba(255, 213, 0, 0.16)' : '#0b1320',
                                                        color: isSelected ? '#FFD500' : '#cbd5e1',
                                                        fontSize: '0.78rem',
                                                        fontWeight: isSelected ? 'bold' : 'normal',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    {d.name}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem' }}>
                                            Fondo Centro:
                                            <input type="color" value={activeSlide.bg1 || '#0D213F'} onChange={e => updateActiveSlide(sl => ({ ...sl, bg1: e.target.value, patternColor: null, accentLineColor: null }))} />
                                        </label>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem' }}>
                                            Fondo Bordes:
                                            <input type="color" value={activeSlide.bg2 || '#071120'} onChange={e => updateActiveSlide(sl => ({ ...sl, bg2: e.target.value }))} />
                                        </label>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', cursor: 'pointer' }}>
                                            <input type="checkbox" checked={!!activeSlide.tornFooter} onChange={e => updateActiveSlide(sl => ({ ...sl, tornFooter: e.target.checked }))} />
                                            Pie Papel Rasgado (para Fotos)
                                        </label>
                                    </div>
                                </div>
                            )}

                            {/* 4. CAPTION / TEXTO DEL POST ACOMPAÑANTE */}
                            <div style={panelCardStyle}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                                    <h4 style={{ margin: 0, fontSize: '0.9rem', color: '#e5e7eb' }}>📝 Texto para acompañar la publicación</h4>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            navigator.clipboard.writeText(activeCaption);
                                            alert('¡Texto copiado al portapapeles!');
                                        }}
                                        style={{ ...iconActionBtn, color: '#FFD500', borderColor: '#FFD500' }}
                                    >
                                        <Copy size={13} /> Copiar Texto
                                    </button>
                                </div>
                                <textarea
                                    rows={3}
                                    value={activeCaption}
                                    onChange={e => setActiveCaption(e.target.value)}
                                    placeholder="Acá tenés el texto y los hashtags listos para copiar y pegar en Meta Business Suite o Instagram..."
                                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', background: '#0b1320', border: '1px solid #334155', color: '#e5e7eb', fontSize: '0.84rem', resize: 'vertical' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// Estilos reutilizables limpios
const panelCardStyle = {
    background: '#152033',
    borderRadius: '12px',
    padding: '1.1rem',
    border: '1px solid #283548'
};

const panelTitleStyle = {
    margin: '0 0 0.75rem 0',
    fontSize: '0.92rem',
    color: '#FFD500',
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
};

const addBtnStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '7px 12px',
    borderRadius: '8px',
    background: '#0b1320',
    border: '1px solid #334155',
    color: '#e5e7eb',
    fontSize: '0.8rem',
    fontWeight: '600',
    cursor: 'pointer'
};

const quickBtnStyle = {
    padding: '6px 11px',
    borderRadius: '7px',
    background: '#0b1320',
    border: '1px solid rgba(255,213,0,0.3)',
    color: '#e5e7eb',
    fontSize: '0.78rem',
    cursor: 'pointer'
};

const iconActionBtn = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    padding: '5px 8px',
    borderRadius: '6px',
    background: '#0b1320',
    border: '1px solid #334155',
    color: '#cbd5e1',
    fontSize: '0.76rem',
    cursor: 'pointer'
};

const smallLabelStyle = {
    display: 'block',
    fontSize: '0.73rem',
    color: '#9ca3af',
    marginBottom: '4px',
    fontWeight: 'bold'
};

const inputSelectStyle = {
    width: '100%',
    padding: '7px 9px',
    borderRadius: '7px',
    background: '#0b1320',
    border: '1px solid #334155',
    color: 'white',
    fontSize: '0.83rem'
};
