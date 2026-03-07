export type NodeEnv = 'development' | 'test' | 'production';

const DB_URLS = ['postgres://', 'mysql://', 'mongodb://']

export interface AppConfig {
  port: number;                  // 1..65535
  nodeEnv: NodeEnv;              // строго одно из трёх значений
  dbUrl: string;                 // must start with 'postgres://' | 'mysql://' | 'mongodb://'
  featureX: boolean;             // 'true' | 'false' в env
}

type HelpersReturnType<T> = {
  errorMessage?: string;
  value: T;
}

const parseIntInRange = (port?: string): HelpersReturnType<number> => {
  const number = Number(port);
  const result: HelpersReturnType<number> = {
    value: number,
  }

  if (Number.isNaN(number) || number < 1 || number > 65535) {
    result.errorMessage = `PORT must be integer in [1..65535], got: ${port}`;
    return result;
  }

  return result;
}

const parseEnum = (nodeEnv?: string): HelpersReturnType<NodeEnv> => {
  const result: HelpersReturnType<NodeEnv> = {
    value: nodeEnv as NodeEnv,
  }

  if (nodeEnv !== 'development' && nodeEnv !== 'test' && nodeEnv !== 'production') {
    result.errorMessage = `NODE_ENV must be one of (development|test|production), got: ${nodeEnv}`;
    return result;
  }

  return result;
}

const parseBoolean = (value?: string) => {
  const result: HelpersReturnType<boolean> = {
    value: Boolean(value),
  }

  if (value !== 'true' && value !== 'false') {
    result.errorMessage = `FEATURE_X must be 'true' or 'false', got: ${value}`;
    return result;
  }

  return result;
}

const parseUrlWithSchemes = (dbUrl?: string) => {
  const isAllowedUrl = DB_URLS.some((url) => dbUrl?.startsWith(url));
  const result: HelpersReturnType<string> = {
    value: dbUrl as string,
  }

  if (!isAllowedUrl) {
    result.errorMessage = `DB_URL must start with one of ${DB_URLS.join(', ')}, got: ${dbUrl}`;
    return result;
  }

  return result;
}

export function loadConfig(env: Record<string, string | undefined>): AppConfig {
  const portData = parseIntInRange(env['PORT']);
  const nodeEnvData = parseEnum(env['NODE_ENV']);
  const featureData = parseBoolean(env['FEATURE_X']);
  const urlData = parseUrlWithSchemes(env['DB_URL']);

  const errors: string[] = [];

  if (portData.errorMessage) {
    errors.push(portData.errorMessage);
  }

  if (nodeEnvData.errorMessage) {
    errors.push(nodeEnvData.errorMessage);
  }

  if (urlData.errorMessage) {
    errors.push(urlData.errorMessage);
  }

  if (featureData.errorMessage) {
    errors.push(featureData.errorMessage);
  }

  if (errors.length > 0) {
    throw new Error(`Invalid config:\n${errors.map(error => ` - ${error}`).join('\n')}`);
  }

  return {
    port: portData.value,
    nodeEnv: nodeEnvData.value,
    dbUrl: urlData.value,
    featureX: featureData.value,
  }
}

console.log(loadConfig({
  PORT: 'abc',        // должно быть число
  NODE_ENV: 'dev',    // должен быть из перечисления
  DB_URL: 'http://x', // неподдерживаемая схема
  FEATURE_X: 'maybe', // должно быть true|false
}))
