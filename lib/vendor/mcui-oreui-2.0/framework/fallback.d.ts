import { InjectionKey } from 'vue';

/** Resolve an injected service, or create one scoped to the current Vue app context. */
export declare function useMcService<T>(key: InjectionKey<T>, create: () => T): T;
