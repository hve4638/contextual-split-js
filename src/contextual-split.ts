import { StringResult } from './types';

/**
 * Splits a string by delimiter and tracks positions with left/right context.
 * @param text - The string or StringResult to split
 * @param delimiter - The delimiter to split by
 * @returns Array of objects containing each part, position, and surrounding context
 */
export function cSplit(text: string | StringResult, delimiter: string): StringResult[] {
    const result: StringResult[] = [];

    if (typeof text === 'string') {
        const parts = text.split(delimiter);
        let currentPosition = 0;

        for (let i = 0; i < parts.length; i++) {
            const value = parts[i];
            const left = text.substring(0, currentPosition);
            const right = text.substring(currentPosition + value.length);

            result.push({ value, position: currentPosition, left, right });
            currentPosition += value.length + (i < parts.length - 1 ? delimiter.length : 0);
        }

        return result;
    }
    else {
        const parts = text.value.split(delimiter);
        let valuePosition = 0;
        let currentPosition = text.position;
        const fullText = text.left + text.value + text.right;

        for (let i = 0; i < parts.length; i++) {
            const value = parts[i];
            const left = fullText.substring(0, currentPosition);
            const right = fullText.substring(currentPosition + value.length);

            result.push({ value, position: currentPosition, left, right });

            currentPosition += value.length + (i < parts.length - 1 ? delimiter.length : 0);
        }

        return result;
    }
}