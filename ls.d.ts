export declare const ls: <D extends Record<string, unknown>>(key: string) => {
    get: <P extends Partial<D>>(defaultData?: P) => D | P;
    put: <P extends Partial<D>>(data: P) => Promise<void>;
    drop: () => void;
};
