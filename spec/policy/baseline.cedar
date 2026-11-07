// Базовые запреты шлюза: действуют поверх политик доменов. Схема – schema.cedarschema.

// Агент или приложение приостановлено или выведено – ничего.
forbid (principal, action, resource)
when { !["active", "draft"].contains(context.agent.status) };

// Черновик агента – только автор (ответственный), только чтение обычных данных.
forbid (principal, action, resource)
when {
  context.agent.status == "draft" &&
  (action != Action::"read" ||
   context.dataClass != "public" ||
   principal != context.agent.sponsor)
};

// Агент сам по себе (без сотрудника) – только если он и есть клиент запроса.
forbid (principal is Agent, action, resource)
unless { context.agent == principal };

// Выведенная операция не вызывается.
forbid (principal, action, resource)
when { resource.status == "decommissioned" };

// Агент на компьютере сотрудника не получает персональные данные и зарплату.
forbid (principal, action, resource)
when {
  context.agent.location == "device" &&
  ["personal", "salary"].contains(context.dataClass)
};

// Класс запроса не может быть мягче объявленного в контракте.
forbid (principal, action, resource)
when {
  (resource.dataClass == "salary" && context.dataClass != "salary") ||
  (resource.dataClass == "personal" && !["personal", "salary"].contains(context.dataClass)) ||
  (resource.dataClass == "commercial" && context.dataClass == "public")
};
