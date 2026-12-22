# BitEvo | Русский / English

## Русский

# Как проверить перенос архива ИИ до полной миграции

Команда переносит историю чатов и спрашивает: согласовали ли запуск пилота? В двух выжимках написано, что всё готово. Но обе ссылаются на один ответ ассистента. Решение владельца касалось только подготовки, а подтверждения запуска нет.

Найти похожий текст недостаточно. Перед полной миграцией проверьте, можно ли восстановить решение по оригиналу и сколько работы это действительно экономит.

## 1. Зафиксируйте версию архива

Сохраните неизменённый экспорт. Запишите источник, дату выгрузки, версию или контрольную сумму и границы: какие ветки, сообщения и вложения доступны. Если экспорт не показывает вложения, это неизвестность, а не доказательство их отсутствия.

В карточке решения укажите беседу, сообщение, роль автора и ветку. Храните отдельно просьбу, утверждение ассистента и подтверждённый результат. При новом экспорте проверяйте указатели заново. Повторную обработку считайте один раз только после сверки сохранённого результата; расхождение остановите на проверку вместо перезаписи.

## 2. Сверьте утверждения независимо

Пусть два помощника или ревьюера сначала ответят отдельно. От каждого нужны вывод, конкретное место в оригинале, его версия и то, что не удалось подтвердить. Сравнивайте источники, а не количество одинаковых ответов. Две выжимки из одного сообщения не дают второго подтверждения.

Попросите проверяющего открыть исходное место. Если первичный источник противоречит выводу или нужная версия недоступна, отметьте это явно. В примере верный вывод: подготовка согласована, запуск не подтверждён. Ни старое поручение, ни согласие ревьюеров не даёт нового разрешения на действие.

[Исследование ACL о голосовании и согласовании](https://aclanthology.org/2025.findings-acl.606/) показывает, что полезность протокола зависит от задачи. Это не повод считать голоса доказательствами.

## 3. Измерьте время на одних и тех же вопросах

Для одного решения подготовьте пять вопросов: точная ссылка, перефразировка, альтернативная ветка, конфликт версий и вопрос без ответа в источнике. Сравните ручной поиск и поиск с помощником на том же наборе. Чтобы второй проход не выигрывал за счёт запоминания, дайте режимы разным проверяющим или меняйте их порядок на сопоставимых заданиях. В обоих режимах учитывайте все вопросы, включая пропуски и неудачные ответы. Засекайте не только получение черновика, но и проверку ссылки, уточнения и исправления.

**Условный пример:** ручной проход занял 40 минут. Помощник выдал ответы за 28, проверка заняла 8, исправления ещё 6. Итого 42 минуты: экономии нет. Даже если итог быстрее, не заявляйте пользу, если качество упало или потерялась важная оговорка. Результат одной пробы не равен окупаемости всей миграции.

## 4. Расширяйте только то, что сможете проверить

Назначьте одного ответственного за итог, запланируйте время на ревью и оставьте запас на исключения. Показывайте отдельно, сколько карточек подготовлено и сколько проверено по оригиналу. Если ревью не успевает за черновиками, отложите непроверенное, а не отмечайте его готовым.

**Первый шаг:** выберите один повторяющийся вопрос о решении команды. Соберите карточку с версией и источником и проведите небольшое сравнение. Переходите к следующему набору только когда доказательства открываются, качество не падает и проверка помещается в выделенное время.

## English

# How to test an AI archive migration before moving everything

A team moves its chat history and asks whether it approved a pilot launch. Two summaries say everything is ready. Both point to the same assistant reply. The owner approved preparation only, and there is no evidence of a launch.

Finding similar wording is not enough. Before a full migration, check whether you can reconstruct the decision from the original and whether the new process actually saves work.

## 1. Pin the archive version

Keep the original export unchanged. Record its source, export date, version or checksum, and coverage: which branches, messages, and attachments are visible. If the export does not expose attachments, mark them unknown rather than absent.

On each decision card, retain the conversation, message, author role, and branch. Separate the request, the assistant's account, and the verified outcome. Check references again when the export changes. Count a retry only once, after reading back the saved result. If it differs, pause for review instead of overwriting it.

## 2. Review claims independently

Have two assistants or reviewers answer independently before comparing drafts. Ask each for a conclusion, an exact reference in the original, its version, and what they could not verify. Compare sources rather than counting matching answers. Two summaries of the same message are not two confirmations.

Ask a reviewer to open the original. If it contradicts the claim or the relevant version is unavailable, say so. In the example, preparation was approved; launch was not confirmed. An old instruction or agreement between reviewers does not grant fresh authority to act.

[An ACL study on voting and consensus](https://aclanthology.org/2025.findings-acl.606/) found that the choice of protocol mattered on the tasks studied. That does not make votes evidence.

## 3. Measure time on the same questions

For one decision, prepare five questions: an exact reference, a paraphrase, an alternate branch, a version conflict, and a question the source cannot answer. Compare manual and assisted retrieval on the same set. To reduce practice effects, use separate reviewers or vary the order on comparable items. Include every assigned question, including unanswered or failed ones. Count time for checking citations, clarifying, and correcting, not just generating a draft.

**Illustrative example:** Manual review takes 40 minutes. The assistant produces answers in 28 minutes, review takes 8, and corrections take 6. Total: 42 minutes, so there is no saving. Even if the total is lower, do not claim a benefit if quality falls or a material caveat disappears. A single trial is not a return-on-investment estimate for the migration.

## 4. Expand only as fast as you can review

Name one person responsible for the result, budget review time, and leave room for exceptions. Report how many cards were prepared and how many were checked against the original. If review cannot keep up, leave unchecked cards as drafts rather than calling them complete.

**First step:** Pick one recurring question about a team decision. Make a source-linked, versioned card and run a small comparison. Move on only when the evidence opens, quality holds, and review fits the available time.
