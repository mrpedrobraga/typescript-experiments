import { execute, HandlerMap, Program } from "./effects.ts";
import process from "node:process";
import { Beep, beep, MyEffects, Print, print } from "./IO.ts";

async function* main(): Program<void, Print | Beep> {
    yield print("Hello, world!");
    yield beep();
}

const HANDLERS: HandlerMap<MyEffects> = {
    print: console.log,
    beep: function (): undefined {
        process.stdout.write("\u0007");
    },
};

const DBG_HANDLERS: HandlerMap<MyEffects> = {
    print(text: string) {
        console.log(`DEBUG_LOG: ${text}`);
    },
    beep: function (): undefined {
        console.log("Beep!");
        process.stdout.write("\u0007");
    },
};

await execute(main(), HANDLERS);
// await execute(main(), DBG_HANDLERS);
