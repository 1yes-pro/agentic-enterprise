# Промпты агентов

Готовые задания для агента (Claude Code, Codex, любой другой с доступом к файлам и git): построить основу –
ландшафт, процессы, контракты, политики, навыки – и поддерживать её. Каждый промпт опирается на
[спецификацию](../spec/README.md): вход и выход – файлы по её форматам.

## Как пользоваться

1. **Рабочая копия.** Агент работает в клоне репозитория ИТ (ландшафт, процессы, контракты, политики) в отдельной
   ветке; рядом – клоны систем, о которых идёт речь, только на чтение.
2. **Спецификация рядом.** Папка `spec/` этого репозитория – в рабочей копии или доступна агенту по пути: промпты
   ссылаются на неё в «Шаге 0».
3. **Выбор варианта.** У каждой задачи несколько вариантов промпта под разные системы и специфику. Какой использовать, записано в [`selected.yaml`](selected.yaml) вашего форка; записи нет – вариант по умолчанию из карточки задачи.
4. **Запуск.** Дать агенту текст промпта целиком и параметры из раздела «Вход» (`<system>`, `<repo>`, текст
   запроса). В Claude Code промпт можно оформить пользовательской командой или навыком, в других агентах – передать
   как текст задачи.
5. **Результат – merge request.** Агент пишет файлы в ветку и возвращает отчёт по форме раздела «Выход». Публикует
   человек после проверок CI (схемы, тесты политик) и ревью.
6. **Повтор.** Промпты поддержки (`repo-refresh`, `doc-status`, `vendor-update-check`, ревью) запускаются по
   событию: изменение кода, новый релиз вендора, merge request.

Общие правила всех промптов: нет факта в коде или документе – «Нужно интервью»,
не догадка; цифры – подсчётом; утверждения о коде – с файлом и строкой; рабочие базы не меняются.

Структура каждого промпта: роль и цель → вход → шаг 0 (что прочитать) → шаги → проверка перед записью → выход →
чего не делать.

## Последний шаг любого промпта – вернуть находку в методологию

Если в работе агент сделал то, что пригодится другим, – новый промпт или навык для системы, шкалу доработок для системы кроме 1С, исправление дыры в промпте или спецификации, – он **предлагает человеку** отправить это пул-реквестом в [исходный репозиторий методологии](https://github.com/1yes-pro/agentic-enterprise):

1. Отделить общее от своего: убрать имена компании, адреса, данные и код клиента; пример – на вымышленной «Ромашке».
2. Подготовить пул-реквест по [CONTRIBUTING.md](../CONTRIBUTING.md): что меняется, зачем, на каком типе компании и систем проверено.
3. Показать человеку и отправить **только с его согласия**.


## Каталог задач

У каждой задачи – папка: карточка задачи (`README.md`: вход, выход, как выбрать) и варианты промпта под разные системы и специфику. Вход и выход у всех вариантов одинаковые – по спецификации, поэтому вариант можно заменить, не трогая остальные промпты.

| Задача | Назначение | Варианты | Этап |
|---|---|---|---|
| **Архитектура** | | | |
| [architecture/levels-audit](architecture/levels-audit/README.md) | аудит доработок ядра | [universal](architecture/levels-audit/universal.md) | 8 |
| [architecture/operation-from-request](architecture/operation-from-request/README.md) | запрос → операция | [universal](architecture/operation-from-request/universal.md) | 4, 6 |
| [architecture/policy-author](architecture/policy-author/README.md) | политика из правила | [universal](architecture/policy-author/universal.md) | 2 |
| [architecture/remediation-plan](architecture/remediation-plan/README.md) | план вывода долга | [universal](architecture/remediation-plan/universal.md) | 8 |
| [architecture/vendor-update-check](architecture/vendor-update-check/README.md) | проверка перед обновлением вендора | [universal](architecture/vendor-update-check/universal.md) | 8 |
| **Сборка** | | | |
| [build/adapter-operation](build/adapter-operation/README.md) | операция адаптера системы ядра (сейчас – вариант для 1С) | [1c-http-service](build/adapter-operation/1c-http-service.md) | 4, 7 |
| [build/employee-app](build/employee-app/README.md) | приложение сотрудника | [universal](build/employee-app/universal.md) | 6 |
| [build/skill](build/skill/README.md) | навык роли | [universal](build/skill/universal.md) | 5 |
| **Ландшафт** | | | |
| [landscape/doc-status](landscape/doc-status/README.md) | отчёт о свежести | [universal](landscape/doc-status/universal.md) | 1, 9 |
| [landscape/interview](landscape/interview/README.md) | закрыть пробелы интервью | [universal](landscape/interview/universal.md) | 1 |
| [landscape/repo-docs](landscape/repo-docs/README.md) | первое описание репозитория | [universal](landscape/repo-docs/universal.md) | 1 |
| [landscape/repo-refresh](landscape/repo-refresh/README.md) | обновить описание по изменениям кода | [universal](landscape/repo-refresh/universal.md) | 1, 9 |
| [landscape/system](landscape/system/README.md) | собрать уровень системы | [universal](landscape/system/universal.md) | 1 |
| [landscape/verify-integrations](landscape/verify-integrations/README.md) | сверить поток между двумя системами | [universal](landscape/verify-integrations/universal.md) | 1 |
| **Процессы** | | | |
| [processes/describe](processes/describe/README.md) | описать процесс L3 | [universal](processes/describe/universal.md) | 1б |
| [processes/gap](processes/gap/README.md) | разрыв «система ↔ люди» | [universal](processes/gap/universal.md) | 1б, 6 |
| [processes/interview](processes/interview/README.md) | как идёт на деле | [universal](processes/interview/universal.md) | 1б |
| [processes/link-operations](processes/link-operations/README.md) | связать шаги с операциями и инструкциями | [universal](processes/link-operations/universal.md) | 1б, 4 |
| [processes/map](processes/map/README.md) | карта процессов домена | [universal](processes/map/universal.md) | 1б |
| [processes/review-pack](processes/review-pack/README.md) | встреча с бизнесом | [universal](processes/review-pack/universal.md) | 1б |
| **Ревью** | | | |
| [review/contract](review/contract/README.md) | ревью контракта | [universal](review/contract/universal.md) | 4, 6 |
| [review/policy](review/policy/README.md) | ревью политик | [universal](review/policy/universal.md) | 2, 9 |

**Ждём варианты** под свои системы и специфику, например: описание выгрузки конфигурации 1С (`landscape/repo-docs/1c-config`), микросервисов (`…/microservices`), адаптер для систем не на 1С (`build/adapter-operation/rest-service`), процесс по интервью без доступа к системе (`processes/describe/from-interviews`).

## Цепочки

| Задача | Порядок |
|---|---|
| Пилот с нуля | `repo-docs` по репозиториям → `system` → `verify-integrations` → `map` → `describe` → `review-pack` → `link-operations` → `operation-from-request` → `adapter-operation` → `policy-author` → `skill` |
| Сотрудник упёрся в границу | `operation-from-request` → (`adapter-operation`) → `policy-author` → `review/contract`, `review/policy` |
| Новый релиз вендора | `vendor-update-check` → прогон контрактов → `repo-refresh` |
| Квартал | `doc-status` → `repo-refresh` по отставшим → `levels-audit` → пересмотр доступа агентов (`spec/agents`) |
