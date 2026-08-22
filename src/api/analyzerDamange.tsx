// src/app/api/analyze-damage/route.ts
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { imageUrl } = await request.json();

    if (!imageUrl) {
      return NextResponse.json(
        { error: 'Se requiere la URL de la imagen' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY no está configurada en .env.local' },
        { status: 500 }
      );
    }

    // 1. Descargar la imagen y convertirla a Base64
    const imageResponse = await fetch(imageUrl);
    const arrayBuffer = await imageResponse.arrayBuffer();
    const base64Image = Buffer.from(arrayBuffer).toString('base64');
    const mimeType = imageResponse.headers.get('content-type') || 'image/jpeg';

    // 2. Prompt instructivo para evaluación estructural sísmica
    const prompt = `Analiza detenidamente esta fotografía de una infraestructura o edificación afectada.
Tu tarea es actuar como un ingeniero estructural experto en emergencias sísmicas en Colombia.

Devuelve ÚNICAMENTE un objeto JSON estricto con el siguiente formato exacto (sin Markdown, sin bloques de código tipo \`\`\`json):
{
  "severity": "LEVE" | "MODERADO" | "SEVERO",
  "summary": "Resumen técnico de 2 frases sobre los grietas o fisuras visibles.",
  "recommendations": "Recomendación inmediata de seguridad para los ocupantes."
}

Criterios de clasificación:
- SEVERO: Grietas diagonales pronunciadas en columnas/vigas, desprendimiento de concreto estructural, inclinación de muros de carga o riesgo inminente de colapso.
- MODERADO: Grietas profundas en muros de mampostería, desprendimiento de pañete/estuco sin compromiso de columnas principales.
- LEVE: Fisuras superficiales en pintura, grietas finas en acabados, daños cosméticos minoritarios.`;

    // 3. Llamar a la API de Gemini (modelo gemini-2.5-flash)
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const geminiResponse = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
              {
                inline_data: {
                  mime_type: mimeType,
                  data: base64Image,
                },
              },
            ],
          },
        ],
      }),
    });

    if (!geminiResponse.ok) {
      const errorText = await geminiResponse.text();
      console.error('Error Gemini API:', errorText);
      throw new Error('Error al procesar la imagen con Gemini');
    }

    const result = await geminiResponse.json();
    const rawText =
      result.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '{}';

    // Limpiar posibles etiquetas markdown
    const cleanJson = rawText.replace(/```json|```/g, '').trim();
    const parsedData = JSON.parse(cleanJson);

    return NextResponse.json({ success: true, analysis: parsedData });
  } catch (error: any) {
    console.error('Error en analyze-damage:', error);
    return NextResponse.json(
      {
        error: error.message || 'Error al analizar el daño estructural',
        analysis: {
          severity: 'MODERADO',
          summary: 'No se pudo realizar la inspección por IA automáticamente.',
          recommendations: 'Consulte con un profesional de la construcción local.',
        },
      },
      { status: 500 }
    );
  }
}