Реализуйте функцию ``loadConfig(env: Record<string, string | undefined>): AppConfig``, которая валидирует и приводит значения из объекта окружения (например, process.env) к строго типизированной структуре AppConfig.

Если есть ошибки — собирает все и кидает один Error с их описанием.

Типы и сигнатура функции:

```export type NodeEnv = 'development' | 'test' | 'production';

export interface AppConfig {
  port: number;                  // 1..65535
  nodeEnv: NodeEnv;              // строго одно из трёх значений
  dbUrl: string;                 // must start with 'postgres://' | 'mysql://' | 'mongodb://'
  featureX: boolean;             // 'true' | 'false' в env
}
```
Требования:
```
1. Соберите все ошибки в один Error с текстом вида:
   Invalid config:
    - PORT must be integer in [1..65535], got: "abc"
    - NODE_ENV must be one of (development|test|production), got: "dev"
2. Не используйте внешние библиотеки (zod, yup и т.п.).
3. Реализуйте хелперы:
  - parseIntInRange
  - parseEnum
  - parseBoolean
  - parseUrlWithSchemes
```
