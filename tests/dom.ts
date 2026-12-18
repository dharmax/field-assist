// Gives each browser-facing story a clean DOM with constructors from the same realm.
import { JSDOM } from 'jsdom';

export function useDom() {
    const { window } = new JSDOM();
    const globals = ['document', 'HTMLElement', 'HTMLInputElement', 'HTMLTextAreaElement', 'Event'] as const;
    const previous = globals.map(key => Object.getOwnPropertyDescriptor(globalThis, key));
    globals.forEach(key => {
        Object.defineProperty(globalThis, key, { configurable: true, writable: true, value: window[key] });
    });
    return () => {
        window.close();
        globals.forEach((key, index) => {
            const descriptor = previous[index];
            if (descriptor) Object.defineProperty(globalThis, key, descriptor);
            else Reflect.deleteProperty(globalThis, key);
        });
    };
}
