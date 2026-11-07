# Задача: план вывода долга по годам

План вывода долга.

| | |
|---|---|
| **Вход → выход** | аудит → план Get Clean по годам |
| **Формат результата** | [spec/levels](../../../spec/levels/README.md), [spec/metrics](../../../spec/metrics/README.md) – одинаковый у всех вариантов |
| **Этап чеклиста** | 8 |

## Варианты

| Вариант | Когда подходит | Проверен в деле |
|---|---|---|
| [universal](universal.md) | любая система; особенности 1С учтены по тексту | – |

По умолчанию – `universal`.

## Как выбрать

В своём форке укажите вариант в [`prompts/selected.yaml`](../../selected.yaml): `architecture/remediation-plan: <вариант>` или путь к своему файлу. Агент берёт промпт оттуда; записи нет – вариант по умолчанию.

## Свой вариант

1. Скопируйте ближайший вариант в `prompts/architecture/remediation-plan/<имя>.md` – имя по системе или специфике: `1c-config`, `microservices`, `sap`, `from-interviews`.
2. Меняйте шаги, но не вход и выход: результат – в формате [spec/levels](../../../spec/levels/README.md), [spec/metrics](../../../spec/metrics/README.md). Тогда остальные промпты работают с ним без изменений.
3. Допишите строку в таблицу вариантов выше и выберите его в `prompts/selected.yaml`.
4. Пригодится другим – пул-реквестом в [исходный репозиторий](https://github.com/1yes-pro/agentic-enterprise) ([CONTRIBUTING](../../../CONTRIBUTING.md)).
