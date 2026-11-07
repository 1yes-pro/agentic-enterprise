# Спецификация

Форматы, поля, критерии и проверки для тех, кто внедряет. Идеи и «почему» – в концепции ([docs/](../docs/01-why.md)),
этапы проекта – в [чеклисте](../CHECKLIST.md), готовые промпты для агентов – в [prompts/](../prompts/README.md).

| Раздел | Что внутри | Концепция | Промпты |
|---|---|---|---|
| [landscape](landscape/README.md) | структура документации ландшафта: ландшафт → система → репозиторий; карточка системы; карта интеграций; метка коммита и свежесть; шаблоны | [4](../docs/04-landscape.md) | [landscape/*](../prompts/landscape) |
| [processes](processes/README.md) | уровни L0–L5; карточки направления и процесса в формате вики процессов (схема); шаги L4 и связь с операциями шлюза, L5 → инструкции; реестр ролей; статус ревью и пакет для бизнеса; разрывы | [5](../docs/05-processes.md) | [processes/*](../prompts/processes) |
| [capability](capability/README.md) | карточка бизнес-возможности: владелец, операции, события, мастер-данные («у данных один владелец»), связь с каталогом | [6](../docs/06-gateway.md), [8](../docs/08-contract.md) | [operation-from-request](../prompts/architecture/operation-from-request/README.md), [review/contract](../prompts/review/contract/README.md) |
| [contract](contract/README.md) | OpenAPI 3.1 + `x-behavior` ([схема](contract/x-behavior.schema.json), [проверка](contract/check_contract.py)); статусы и преемник; совместимость; аннотации MCP; Arazzo; события CloudEvents | [8](../docs/08-contract.md), [9](../docs/09-adapter.md) | [operation-from-request](../prompts/architecture/operation-from-request/README.md), [adapter-operation](../prompts/build/adapter-operation/README.md), [review/contract](../prompts/review/contract/README.md) |
| [policy](policy/README.md) | Cedar: [схема](policy/schema.cedarschema), [базовые запреты](policy/baseline.cedar), сущности, действия, context; правила написания; режимы «только журнал» → запрет; [тесты](policy/tests/example.tests.json) и проверка «слишком широко» | [10](../docs/10-data-classes.md), [6](../docs/06-gateway.md) | [policy-author](../prompts/architecture/policy-author/README.md), [review/policy](../prompts/review/policy/README.md) |
| [llm-gateway](llm-gateway/README.md) | ключи; маршрут по классу данных; фильтр; лимиты и бюджеты; правила к каждому запросу; поля журнала; режимы; открытые основы | [7](../docs/07-llm-gateway.md) | – |
| [auth](auth/README.md) | токен с адресатом, без проброса токена клиента, обмен токена; вход в систему под пользователем; 1С – JWT шлюза и его риски | [6](../docs/06-gateway.md), [9](../docs/09-adapter.md) | [adapter-operation](../prompts/build/adapter-operation/README.md), [employee-app](../prompts/build/employee-app/README.md) |
| [agents](agents/README.md) | карточки агента и приложения; учётка и ответственный; жизненный цикл; пересмотр доступа; теневые агенты; формат инструкции и навыка | [11](../docs/11-agents.md) | [employee-app](../prompts/build/employee-app/README.md), [skill](../prompts/build/skill/README.md) |
| [levels](levels/README.md) | уровни доработок A–D: классы объектов, правило уровня, адаптер-обёртка, условно чистый C, шкала интеграций, исключения, Stay Clean / Get Clean; для 1С – [levels-1c](levels/levels-1c.md) | [12](../docs/12-extension-levels.md) | [levels-audit](../prompts/architecture/levels-audit/README.md), [remediation-plan](../prompts/architecture/remediation-plan/README.md), [vendor-update-check](../prompts/architecture/vendor-update-check/README.md) |
| [metrics](metrics/README.md) | уровни зрелости; метрики ядра, шлюзов и знания; цели; отчёт квартала | [14](../docs/14-maturity.md) | [levels-audit](../prompts/architecture/levels-audit/README.md) |

## Как разделы связаны

```mermaid
flowchart LR
  L["landscape<br/>системы, доступ, доработки"] --> P["processes<br/>шаги L4, L5"]
  L --> LV["levels · metrics"]
  P --> CAP["capability"]
  CAP --> C["contract"]
  L --> C
  C --> POL["policy"]
  C --> LG["llm-gateway<br/>класс данных"]
  AU["auth"] --> POL
  AG["agents"] --> POL
  P --> AG
```

| Связь | Через что |
|---|---|
| ландшафт → контракт | `access.md` даёт класс данных и права; `extension-points.md` – кандидатов в операции |
| процесс → контракт | шаг L4 → `operationId`; кандидаты – `operations-candidates.md` |
| процесс → агенты | шаг L5 → инструкция; процесс роли → навык |
| возможность → политика | `id` возможности = `Domain` в Cedar |
| контракт → политика | `x-behavior.action` = действие Cedar; `dataClass` → атрибут `Operation` |
| агенты → политика | карточка агента → сущность `Agent` (`location`, `sponsor`, `status`) |
| контракт → шлюз к моделям | класс данных ответа → метка сессии → маршрут модели |

Образцы на синтетической компании – [examples/](../examples/contract-operation.yaml): контракт и политики
проходят проверки своих разделов.

## Общие правила

- **Нет факта – «Нужно интервью».** Одна пометка во всех файлах спецификации, ландшафта и отчётов агентов.
- **Имена полей.** В карточках YAML ландшафта и процессов – `snake_case`; в расширениях стандартов (`x-behavior` в OpenAPI, context в Cedar, каталог в стиле Backstage) – `camelCase`, как принято в самом стандарте.
- **Схемы mermaid** в документах агентов: в тексте шагов последовательности нет «;» (это разделитель команд), подписи с пробелами и скобками – в кавычках; перед записью схема проверяется парсером mermaid.
- **Находки – вернуть в методологию.** Расширение спецификации, которое пригодится другим, агент предлагает отправить пул-реквестом в исходный репозиторий – без данных компании и с согласия человека ([CONTRIBUTING.md](../CONTRIBUTING.md)).
- **Значения по умолчанию** (пороги свежести, сроки режима «только журнал», сроки исключений и пересмотров) – стартовые; компания задаёт свои и записывает в `decisions.md` ландшафта.
