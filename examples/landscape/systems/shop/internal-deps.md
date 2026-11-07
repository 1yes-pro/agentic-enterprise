# shop – внутренние связи

> [ROUTER](../../ROUTER.md) · [карточка](../../catalog/shop.yaml) · формат – spec/landscape, раздел 5. Сверено: 2026-11-04.

Связи между `catalog-svc`, `orders-svc` и `notify-svc`. Связи с учётной системой – [карта интеграций](../../integrations-map.md).

## Вызовы

| Поток | Канал | Что переносится | Что ломается | Сверено | Статус |
|---|---|---|---|---|---|
| `orders-svc` → `catalog-svc` | HTTP `GET /internal/v1/prices?sku=…`; адрес – `CATALOG_URL` | цены строк корзины при оформлении; ответ `{sku, price, currency}` | оформить заказ нельзя: `orders-svc` отвечает `503` без попыток по старой цене | `orders-svc` `internal/catalog/client.go:31` @ `41d9e07`; `catalog-svc` `internal/api/prices.go:19` @ `e93b0d2` | сверено |

## События и очереди

| Событие или топик | Источник | Получатели | Формат (где определён) | Гарантия доставки |
|---|---|---|---|---|
| `orders.created` | `orders-svc` (`internal/events/publish.go:24` @ `41d9e07`) | `notify-svc` (`app/consumers/orders.py:15` @ `5d0e3b1`) | `{order_id, external_id, phone, email, total}` – `orders-svc` `internal/events/types.go:8`; `notify-svc` читает те же поля (`app/models.py:11`) | смещение фиксируется после обработки – повтор возможен; `notify-svc` отсекает повтор по `order_id` (`app/consumers/orders.py:22`) |
| `orders.status` | `orders-svc` (`internal/events/publish.go:41`) | `notify-svc` (`app/consumers/status.py:12`) | `{order_id, status, changed_at}`; `notify-svc` знает 3 статуса из 4: на `accepted` уведомления нет – намеренно? Нужно интервью | как выше |

## Общие хранилища

Нет: у `catalog-svc` и `orders-svc` свои базы PostgreSQL, `notify-svc` без базы – сверено по чартам `deploy/values-prod.yaml` трёх репозиториев.

## Нужно интервью

- Нет уведомления на статус `accepted` – правило или пропуск? – владелец `shop`.
