# ROUTER – вход в документацию ландшафта «Ромашки»

> Пример по [spec/landscape](../../spec/landscape/README.md). Компания и системы вымышлены; в примере заполнены не все файлы: система `erp` – уровень системы и три файла репозитория `erp-ext-shop`, система `shop` – только внутренние связи.

Первый файл при любом вопросе про системы «Ромашки». До нужного файла – не больше двух переходов.

1. **Система** – «Система → папка»; знаешь только термин – «Термин → система».
2. **Тип вопроса** – «Вопрос → файл».
3. **Свежесть** – [DOC-STATUS.md](DOC-STATUS.md): при оценке `обновить` ключевой факт сверить с кодом.

## Вопрос → файл

| Вопрос | Файл |
|---|---|
| какие системы есть, кто владелец | `catalog/<system>.yaml` |
| что с чем связано между системами | [integrations-map.md](integrations-map.md) |
| из чего состоит система | `systems/<system>/architecture.md`, `components.md` |
| как связаны части системы | `systems/<system>/internal-deps.md` |
| доработки ядра и их уровень | `systems/<system>/extensions.md` |
| роли, права, классы данных | `systems/<system>/access.md` |
| где в коде, как идёт поток | `repos/<repo>/module-map.md`, `runtime-flows.md` |
| контракты, куда добавить | `repos/<repo>/extension-points.md` |
| что нельзя ломать | `repos/<repo>/invariants.md` |
| как выкатить, проверить, откатить | `repos/<repo>/deploy-and-verify.md` |
| зачем, бизнес-правила | `repos/<repo>/how-it-works.md` |
| известный дефект | `systems/<system>/known-issues.md` |

## Система → папка

| Система | Владелец | Репозитории | Папка |
|---|---|---|---|
| Интернет-магазин (`shop`) | группа веб-разработки | `catalog-svc`, `orders-svc`, `notify-svc` | [systems/shop/](systems/shop/internal-deps.md) · [карточка](catalog/shop.yaml) |
| Учёт торговли и склада (`erp`, 1С) | группа 1С | `erp-config`, `erp-ext-shop` | [systems/erp/](systems/erp/architecture.md) · [карточка](catalog/erp.yaml) |

## Термин → система

| Термин и синонимы | Система-владелец данных |
|---|---|
| заказ клиента, заказ, order | `erp` (учёт); `shop` – заказ до передачи в учёт |
| остатки, stock, наличие | `erp` |
| цена, прайс, price | `erp` |
| корзина, cart | `shop` |
| уведомление, SMS, письмо покупателю | `shop` (`notify-svc`) |

## Симптом → откуда копать

| Симптом | Первый шаг |
|---|---|
| на сайте старые остатки | поток `erp-ext-shop → catalog-svc` в [integrations-map.md](integrations-map.md), затем [known-issues erp](systems/erp/known-issues.md) |
| заказ с сайта не появился в учёте | поток `orders-svc → erp-ext-shop`, затем [invariants erp-ext-shop](systems/erp/repos/erp-ext-shop/invariants.md) |
| покупатель не получил SMS | [внутренние связи shop](systems/shop/internal-deps.md) |
