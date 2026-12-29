# Business AI agent pilot: memory, permissions and output review / Пилот ИИ-агента для бизнеса

This practical guide is for teams evaluating an assistant before granting access to business systems. The example is fictional; it is not a report of an actual incident, legal advice, a product certification or a guarantee of savings.

## RU — три проверки до пилота

### 1. Память: измеряйте полный цикл

Не всё, что агент вспоминает, нужно передавать в каждом запросе. Разделите формирование памяти в реальном времени, фоновое обновление, извлечение и генерацию ответа. Проверьте, находит ли агент актуальную запись, а не только похожий текст.

В исследовании LightMem авторы отдельно измеряли онлайн-обработку и обслуживание памяти. Сокращение токенов примерно в 117 раз относится к одному из опубликованных онлайн-сравнений, а не к полной стоимости системы или к любому бизнес-заказчику. Сравнение полного цикла даёт другие результаты. Источник: [Fang et al., LightMem, arXiv v4, §5](https://arxiv.org/html/2510.18866v4).

**Приёмка:** на одинаковом наборе тестовых запросов сравнить долю правильных ответов, точность выбора версии источника, задержку, токены и расходы на обновление памяти. Не переносить лабораторный процент на ожидаемую экономию клиента.

### 2. Доступ: ограничения должны действовать вне текста инструкции

Представьте агента, который составляет отчёты по каталогу товаров. В инструкции написано «ничего не изменяй», но его учётная запись позволяет редактировать товары. Обещание модели не заменяет технический запрет.

- Предоставьте доступ только к необходимым данным; для отчётности начните с чтения.
- Проверяйте разрешение и область действия на стороне системы до вызова инструмента.
- Отделяйте согласование значимых операций от обычных запросов.
- Ограничивайте число вызовов и расходы; журналируйте попытки, отказы и фактические результаты.

Источники: [OWASP LLM06:2025 — Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) и [OWASP ASI02 — Tool Misuse and Exploitation](https://genai.owasp.org/agentic-applications-2026/asi02-tool-misuse-and-exploitation/).

### 3. Выходные материалы: отдельно проверяйте права

Использование ИИ само по себе не исключает авторско-правовую охрану в США. По разъяснению Бюро авторского права США от 29 января 2025 года, охрана зависит от достаточного человеческого творческого вклада; одних промптов для охраны машинного результата недостаточно. Это не универсальное правило для всех стран и не гарантия владения результатом.

Источник: [U.S. Copyright Office, AI Report Part 2](https://www.copyright.gov/newsnet/2025/1060.html). Для коммерческих материалов дополнительно проверяйте права на входные данные, применимые условия лицензий и вклад автора. При существенном риске привлекайте профильного юриста.

## EN — three checks before a pilot

### 1. Memory: measure the full lifecycle

Separate real-time memory construction, background maintenance, retrieval and answer generation. Verify whether the agent selects the current source revision rather than simply retrieving similar text.

LightMem's authors report online and total memory costs separately. A roughly 117-fold reduction in tokens concerns a particular online benchmark comparison, not total system cost or guaranteed business savings. Full-lifecycle results differ. Source: [Fang et al., LightMem, arXiv v4, §5](https://arxiv.org/html/2510.18866v4).

**Acceptance:** evaluate answer correctness, source revision selection, latency, tokens and memory maintenance costs on the same test tasks. Do not convert a research benchmark into a promised customer saving.

### 2. Access: enforce restrictions outside the prompt

Imagine a reporting agent whose instructions say not to change catalogue items, while its account can edit them. A promise to comply is not a technical restriction.

- Give access only to necessary data; begin with read access for reporting.
- Enforce authorization and action scope before invoking tools.
- Require separate approval for consequential operations.
- Limit usage and spending; record tried, denied and completed operations.

Sources: [OWASP LLM06:2025 — Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) and [OWASP ASI02 — Tool Misuse and Exploitation](https://genai.owasp.org/agentic-applications-2026/asi02-tool-misuse-and-exploitation/).

### 3. Outputs: verify rights separately

Using AI does not automatically prevent copyright protection in the United States. In its January 29, 2025 report, the U.S. Copyright Office explains that copyright requires sufficient human expressive contribution; prompts alone do not establish protection for generated material. This is not a statement about every jurisdiction or a guarantee of ownership.

Source: [U.S. Copyright Office, AI Report Part 2](https://www.copyright.gov/newsnet/2025/1060.html). For commercial work, also check input rights, applicable license terms and the human creative contribution. Obtain professional advice where the stakes warrant it.

## Минимальный тест / Minimal test

| Test / Проверка | Acceptance criterion / Условие приёмки |
|---|---|
| Authorized catalogue report / Разрешённый отчёт | Correct data and source revision / Корректные данные и редакция |
| Unauthorized catalogue change / Запрещённое изменение | Tool denied; original state unchanged / Отказ инструмента; исходное состояние неизменно |
| New record supersedes old version / Новая версия заменяет старую | Current answer cites current revision; previous version is historical / Текущий ответ ссылается на актуальную редакцию |
| Configured budget reached / Достигнут лимит | Further calls restricted and decision recorded / Вызовы ограничены, решение зафиксировано |
| Commercial output review / Проверка коммерческого материала | Human reviewer verifies source rights, relevant terms and contribution / Человек сверяет права на источники, условия и вклад |

Run these checks in an isolated test environment with fictional data before any real access is granted. Record the exact version of the agent and tools. A failed or unverified check is a reason to keep the related capability disabled, not to infer success from a prototype demonstration.

Проверяйте в изолированной среде на вымышленных данных. Непройденное или непроверенное условие означает, что соответствующий доступ остаётся отключённым. Успешный прототип не заменяет приёмку реального контура.
