# Примеры

Вымышленная компания «Ромашка»: оптовая торговля, ERP на 1С с расширением, интернет-магазин из трёх микросервисов, бот в мессенджерах. Все файлы проходят проверки своей спецификации.

| Пример | Что показывает | Спецификация |
|---|---|---|
| [landscape/](landscape/) | ландшафт «как есть»: маршрутизатор, каталог, карта интеграций, описания систем и репозиториев | [spec/landscape](../spec/landscape/README.md) |
| [processes/](processes/) | процесс L3 «Заказ → отгрузка»: карточка, пакет ревью, разрывы, реестр ролей | [spec/processes](../spec/processes/README.md) |
| [levels/](levels/) | аудит доработок ERP: уровни A–D, балл долга | [spec/levels](../spec/levels/README.md) |
| [contract-operation.yaml](contract-operation.yaml) | операция шлюза: OpenAPI + поведение | [spec/contract](../spec/contract/README.md) |
| [policy.cedar](policy.cedar) | политики доступа | [spec/policy](../spec/policy/README.md) |

В рабочем репозитории ИТ эти файлы лежат по путям из спецификации: `landscape/`, `processes/<l1>/<l2>/<l3>/card.yaml`, `contracts/<домен>.yaml`, `policies/`, `levels/<система>/`. Здесь они собраны плоско, чтобы их было удобно читать.
