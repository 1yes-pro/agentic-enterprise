// Политики шлюза на Cedar (https://www.cedarpolicy.com).
// Запрос: principal – пользователь, action – вызов или отправка, resource – операция шлюза.
// context: dataClass, model.location ("contour" | "cloud" | "device" | "none"), channel.external, subject.
// Схема – spec/policy/schema.cedarschema.

// Отдел продаж читает и создаёт черновики в операциях продаж.
permit (
  principal in Group::"sales",
  action in [Action::"read", Action::"createDraft"],
  resource in Domain::"sales"
);

// Персональные данные и зарплата – только моделям в контуре компании
// ("none" – данные видит только человек, без модели).
forbid (principal, action, resource)
when {
  ["personal", "salary"].contains(context.dataClass) &&
  !["contour", "none"].contains(context.model.location)
};

// Отдел продаж отправляет сообщения через операции домена «Каналы» (бот в мессенджере, почта).
permit (
  principal in Group::"sales",
  action == Action::"send",
  resource in Domain::"channels"
);

// Во внешние каналы (мессенджеры, почта вне компании) – только обычные и коммерческие данные.
forbid (principal, action == Action::"send", resource)
when {
  context.channel.external &&
  !["public", "commercial"].contains(context.dataClass)
};

// Агент читал недоверенный контент (письмо извне, веб-страницу) – наружу только обычные данные.
forbid (principal, action == Action::"send", resource)
when {
  context.untrusted &&
  context.channel.external &&
  context.dataClass != "public"
};

// Сотрудник видит о себе всё, о других – ничего из кадров.
permit (
  principal,
  action == Action::"read",
  resource in Domain::"hr"
)
when { context has subject && context.subject == principal };
