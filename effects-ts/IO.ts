import { Effect } from "./effects.ts";

type PrintEffect = Effect<"print", [string], void>;
export function print(...args: PrintEffect["args"]): PrintEffect {
    return io("print", ...args);
}
type BeepEffect = Effect<"beep", [], void>;
export function beep(...args: BeepEffect["args"]): BeepEffect {
    return io("beep", ...args);
}
export type IO = PrintEffect | BeepEffect;
export function io<K extends IO["kind"]>(
    kind: K,
    ...args: Extract<IO, { kind: K }>["args"]
): Extract<IO, { kind: K }> {
    return {
        kind,
        args,
        _next: undefined as Extract<IO, { kind: K }>["_next"],
    } as Extract<IO, { kind: K }>;
}
