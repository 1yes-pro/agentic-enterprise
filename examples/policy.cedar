// Политики шлюза на Cedar (https://www.cedarpolicy.com).
// Запрос: principal – пользователь, action – вызов или отправка, resource – операция шлюза.
// context: dataClass, model.location ("contour" | "cloud"), channel.external.

// Отдел продаж читает и создаёт черновики в операциях продаж.
permit (
  principal in Group::"sales",
  action in [Action::"read", Action::"createDraft"],
  resource in Domain::"sales"
);

// Персональные данные и зарплата – только моделям в контуре компании.
forbid (principal, action, resource)
when {
  ["personal", "salary"].contains(context.dataClass) &&
  context.model.location != "contour"
};

// Во внешние каналы (мессенджеры, почта вне компании) – только обычные и коммерческие данные.
forbid (principal, action == Action::"send", resource)
when {
  context.channel.external &&
  !["public", "commercial"].contains(context.dataClass)
};

// Сотрудник видит о себе всё, о других – ничего из кадров.
permit (
  principal,
  action == Action::"read",
  resource in Domain::"hr"
)
when { context.subject == principal };
