export function* repeat<A>(what: A, n: number) {
    for (let i = 0; i < n; i++) {
        yield what;
    }
}

export function* then<A, B>(condition: boolean, a: A, b: B) {
    yield (condition ? a : b);
}

export function* each<T extends unknown[]>(
    ...args: T
): Generator<T[number], void, unknown> {
    for (const item of args) {
        yield item;
    }
}
