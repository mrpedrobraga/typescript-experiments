import { execute, HandlerMap } from "./effects.ts";
import process from "node:process";
import { beep, IO, print } from "./IO.ts";

async function* main() {
    yield print("Hello, world!");
    yield beep();
}

const HANDLERS: HandlerMap<IO> = {
    print: console.log,
    beep: function (): undefined {
        process.stdout.write("\u0007");
    },
};

const DBG_HANDLERS: HandlerMap<IO> = {
    print(text: string) {
        console.log(`DEBUG_LOG: ${text}`);
    },
    beep: function (): undefined {
        console.log("Beep!");
        process.stdout.write("\u0007");
    },
};

await execute(main(), HANDLERS);
