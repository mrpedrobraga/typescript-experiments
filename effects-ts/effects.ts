export type Effect<
    K extends string = string,
    // deno-lint-ignore no-explicit-any
    A extends any[] = any[],
    // deno-lint-ignore no-explicit-any
    N = any,
> = {
    kind: K;
    args: A;
    _next: N;
};

export type HandlerMap<E extends Effect> = {
    [K in E["kind"]]: (
        ...args: Extract<E, { kind: K }>["args"]
    ) =>
        | Extract<E, { kind: K }>["_next"]
        | E
        | Promise<Extract<E, { kind: K }>["_next"] | E>;
};

export async function* handle<E extends Effect, T, EProg extends E>(
    program: AsyncGenerator<EProg, T, unknown>,
    handlers: Partial<HandlerMap<E>>,
) {
    let nextVal: unknown;
    while (true) {
        const { value, done } = await program.next(nextVal);
        if (done) return value;

        const handler = handlers[value.kind as keyof typeof handlers];

        if (handler) {
            const result = await handler(...value.args);

            if (result && typeof result === "object" && "kind" in result) {
                nextVal = yield result;
            } else {
                nextVal = result;
            }
        } else {
            nextVal = yield value;
        }
    }
}

export async function execute<E extends Effect, T, EProg extends E>(
    program: AsyncGenerator<EProg, T, unknown>,
    handlers: Partial<HandlerMap<E>>,
) {
    let nextVal: unknown;
    while (true) {
        const { value, done } = await program.next(nextVal);
        if (done) return value;

        const handler = handlers[value.kind as keyof typeof handlers];

        if (handler) {
            const result = await handler(...value.args);
            nextVal = result;
        }
    }
}
