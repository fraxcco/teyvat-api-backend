import pino from "pino";
import config from "../../config";
import { AsyncLocalStorage } from "async_hooks";

interface RequestContext {
    requestId: string;
}

export const asyncLocalStorage = new AsyncLocalStorage<RequestContext>();

const logger = pino({
    level: config.node_env === "production" ? "info" : "debug",
    mixin() {
        const store = asyncLocalStorage.getStore();
        return store ? { requestId: store.requestId } : {};
    },
    transport: config.node_env !== "production" ? { target: "pino-pretty", options: { colorize: true, translateTime: "SYS:standard" } } : undefined,
});

export default logger;
