import { NextRequest, NextResponse } from 'next/server';
import { generateCartProducts } from './core';

export const maxDuration = 30; // 30 seconds max timeout 

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { prompt, locale } = body;

        const object = await generateCartProducts(prompt, locale);

        return NextResponse.json(object);

    } catch (error: any) {
        if (error.message === 'Prompt is required') {
            return NextResponse.json(
                { error: 'Prompt is required' },
                { status: 400 }
            );
        }

        console.error('[Generate Cart Error]:', error);
        return NextResponse.json(
            { error: 'Internal server error while generating products.' },
            { status: 500 }
        );
    }
}
