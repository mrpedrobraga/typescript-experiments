import { Effect } from "./effects.ts";

export type Print = Effect<"print", [string], void>;
export function print(...args: Print["args"]): Print {
    return io("print", ...args);
}
export type Beep = Effect<"beep", [], void>;
export function beep(...args: Beep["args"]): Beep {
    return io("beep", ...args);
}
export type MyEffects = Print | Beep;
export function io<K extends MyEffects["kind"]>(
    kind: K,
    ...args: Extract<MyEffects, { kind: K }>["args"]
): Extract<MyEffects, { kind: K }> {
    return {
        kind,
        args,
        _next: undefined as Extract<MyEffects, { kind: K }>["_next"],
    } as Extract<MyEffects, { kind: K }>;
}
