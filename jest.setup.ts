import '@testing-library/jest-dom'
import { TransformStream, ReadableStream, WritableStream } from 'web-streams-polyfill';

Object.assign(globalThis, { TransformStream, ReadableStream, WritableStream });

Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation(query => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(), // deprecated
        removeListener: jest.fn(), // deprecated
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
    })),
});
