# ROUTER – вход в документацию ландшафта

Первый файл при любом вопросе про системы компании. До нужного файла – не больше двух переходов. Фактов здесь нет, только адреса.

1. **Система** – таблица «Система → папка»; знаешь только термин – «Термин → система».
2. **Тип вопроса** – таблица «Вопрос → файл».
3. **Свежесть** – [DOC-STATUS.md](DOC-STATUS.md): при оценке `обновить` ключевой факт сверить с кодом.

## Вопрос → файл

| Вопрос | Файл |
|---|---|
| какие системы есть, кто владелец, статус | `catalog/<system>.yaml` |
| что с чем связано между системами, что сломается | [integrations-map.md](integrations-map.md) |
| из чего состоит система, как устроена | `systems/<system>/architecture.md`, `components.md` |
| как связаны части системы | `systems/<system>/internal-deps.md` |
| какие доработки ядра и какого уровня | `systems/<system>/extensions.md` |
| роли, права, классы данных | `systems/<system>/access.md` |
| где в коде X | `repos/<repo>/module-map.md` |
| как идёт поток X | `repos/<repo>/runtime-flows.md` |
| контракты, куда добавить новое | `repos/<repo>/extension-points.md` |
| что значит имя X, значения перечисления | `repos/<repo>/glossary-from-code.md`, затем `systems/<system>/glossary.md` |
| что нельзя ломать | `repos/<repo>/invariants.md` |
| как выкатить, проверить, откатить | `repos/<repo>/deploy-and-verify.md` |
| зачем, бизнес-правила | `repos/<repo>/how-it-works.md` |
| известный дефект или так задумано | `systems/<system>/known-issues.md` |
| почему так решили | `systems/<system>/decisions.md`, [decisions.md](decisions.md) |

## Система → папка

| Система | Владелец | Репозитории | Папка |
|---|---|---|---|
| <!-- имя --> | <!-- роль --> | <!-- id через запятую --> | <!-- ссылка на systems/<id>/architecture.md --> |

## Термин → система

| Термин и синонимы | Система |
|---|---|
| <!-- «заказ клиента», «order» --> | <!-- система-владелец данных --> |

## Симптом → откуда копать

| Симптом | Первый шаг |
|---|---|
| контракт между системами не сходится | строка в [integrations-map.md](integrations-map.md), затем `extension-points.md` обеих сторон и `known-issues.md` обеих систем |
| непонятно поведение X | `runtime-flows.md`, затем `invariants.md` |
