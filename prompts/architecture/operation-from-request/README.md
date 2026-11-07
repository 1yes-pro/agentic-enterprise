# Задача: операция шлюза из запроса

Запрос → операция.

| | |
|---|---|
| **Вход → выход** | запрос сотрудника или кандидат из процесса → решение, черновик контракта, политика с тестами, заявка в ИТ |
| **Формат результата** | [spec/contract](../../../spec/contract/README.md), [spec/policy](../../../spec/policy/README.md), [spec/capability](../../../spec/capability/README.md) – одинаковый у всех вариантов |
| **Этап чеклиста** | 4, 6 |

## Варианты

| Вариант | Когда подходит | Проверен в деле |
|---|---|---|
| [universal](universal.md) | любая система; особенности 1С учтены по тексту | прогнан на примере «Ромашки», 07.11.2026 |

По умолчанию – `universal`.

## Как выбрать

В своём форке укажите вариант в [`prompts/selected.yaml`](../../selected.yaml): `architecture/operation-from-request: <вариант>` или путь к своему файлу. Агент берёт промпт оттуда; записи нет – вариант по умолчанию.

## Свой вариант

1. Скопируйте ближайший вариант в `prompts/architecture/operation-from-request/<имя>.md` – имя по системе или специфике: `1c-config`, `microservices`, `sap`, `from-interviews`.
2. Меняйте шаги, но не вход и выход: результат – в формате [spec/contract](../../../spec/contract/README.md), [spec/policy](../../../spec/policy/README.md), [spec/capability](../../../spec/capability/README.md). Тогда остальные промпты работают с ним без изменений.
3. Допишите строку в таблицу вариантов выше и выберите его в `prompts/selected.yaml`.
4. Пригодится другим – пул-реквестом в [исходный репозиторий](https://github.com/1yes-pro/agentic-enterprise) ([CONTRIBUTING](../../../CONTRIBUTING.md)).
