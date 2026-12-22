export class ENV {

    static getEnv(name: string) {
        const value = process.env[name]?.trim();
        if (!value) {
            throw new Error(`The environment variable "${name}" is missing or empty in the .env file`);
        }
        return value;
    }
}