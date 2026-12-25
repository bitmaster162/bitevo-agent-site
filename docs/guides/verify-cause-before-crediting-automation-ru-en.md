# BitEvo · Проверяйте причину, прежде чем засчитывать результат автоматизации / Verify the cause before crediting automation

## Русский

Один удачный результат в рабочем процессе ещё не означает, что его обеспечила автоматизация. Совпадение времени уведомления и появления результата может быть случайным. Для одного конкретного случая проверьте:

1. Какой именно результат изменился и к какой задаче он относится.
2. Какая попытка автоматизации могла его создать: тот же идентификатор задачи и попытки.
3. Есть ли первичная запись о выполненном действии, которая связывает эту попытку с результатом.
4. Не появилось ли само изменение раньше действия, которому вы его приписываете.

Различайте исправность таймера, приём задания, завершение исполнителем и проверенный результат. Например HTTP 202 означает, что запрос принят в обработку, а не завершён ([RFC 9110](https://www.rfc-editor.org/rfc/rfc9110#section-15.3.3)). Сохраните идентификатор задания и, если сервис его предоставляет, ссылку на состояние; проверяйте её с допустимым интервалом. Засчитывайте результат только после связанного конечного статуса и отдельного чтения нужного объекта. Таймер «OK», принятый запрос или молчание после тайм-аута не означают «готово». Если конечное состояние неизвестно, оставьте ожидание/HOLD, не отправляйте задание повторно вслепую.

**Технические признаки готовности — отдельные свидетельства.** В [Kubernetes](https://kubernetes.io/docs/concepts/workloads/pods/probes/) startup-проверка подтверждает запуск приложения и откладывает liveness/readiness до успешного старта; повторный провал liveness может вызвать перезапуск, а провал readiness помечает контейнер неготовым принимать трафик, не останавливая его сам по себе. Если конкретная проверка не настроена, система может считать её успешной по умолчанию. Поэтому в вымышленном сервисе с живым шлюзом и недоступным обработчиком результаты «процесс жив» и «задача выполнена» различаются. Запишите наличие и результат каждой проверки, редакцию компонента и ID попытки; отдельно нужны ожидаемый ответ по учебному заданию и чтение именно целевого результата. Ни запуск, ни доступный порт, ни зелёная готовность не доказывают выполнение бизнес-задачи или право повторить её. Это пример классификации свидетельств, не инструкция менять настройки или перезапускать рабочий сервис.

Если проверка статуса вернула HTTP 429, сервис ограничил частоту запросов; Retry-After может указывать, сколько ждать ([RFC 6585, §4](https://www.rfc-editor.org/rfc/rfc6585#section-4)). Сделайте паузу в проверках в пределах правил сервиса и согласованного срока; истечение паузы не доказывает, что исходное задание не выполнено, и не разрешает повторную отправку. Автоматический повтор действия с неидемпотентным методом допустим только при установленной идемпотентности именно запроса или доказательстве, что исходная попытка не применена ([RFC 9110, §9.2.2](https://www.rfc-editor.org/rfc/rfc9110#section-9.2.2)), и при действующем разрешении. До этого — HOLD.

Вымышленный пример. В 10:00 помощник прислал уведомление о ходе задачи A. В 10:00 на общей учебной доске появился готовый черновик задачи B. Уведомление относится к другой задаче; данных о том, кто создал черновик B, нет. Статус причины: НЕИЗВЕСТНА. Не записывайте черновик B в достижения помощника. Если в другом случае черновик уже был готов до автоматического действия, это действие не могло быть причиной его первоначального появления.

Одинаковый идентификатор сам по себе тоже не доказывает причину: нужна запись конкретного действия и связь с результатом. Если связь подтверждена в одном случае, это не доказывает экономию времени или эффективность во всех остальных. Для таких выводов потребуется отдельное сопоставимое измерение.

## English

A successful outcome in a workflow does not establish that automation caused that outcome. An update and an outcome appearing at the same time might merely coincide. For one specific case, check:

1. Which result changed and which task it belongs to.
2. Which automation attempt could have created it: the matching task and attempt IDs.
3. Whether a primary record of the completed action links that attempt to the outcome.
4. Whether the outcome existed before the action credited with causing it.

Separate timer health, request acceptance, worker completion and verified output. HTTP 202, for example, means accepted for processing, not finished ([RFC 9110](https://www.rfc-editor.org/rfc/rfc9110#section-15.3.3)). Keep the job ID and, if provided, the status link; check it at the supported interval. Credit the result only after a bound terminal status and readback of the intended object. A healthy timer, accepted request or silence after a timeout does not mean done. If terminal state is unknown, hold rather than blindly resubmit.

**Technical readiness signals are separate evidence.** In [Kubernetes](https://kubernetes.io/docs/concepts/workloads/pods/probes/), a startup probe verifies application startup and postpones liveness/readiness until it succeeds; repeated liveness failure can trigger a restart, whereas readiness failure marks the container unready for traffic without stopping it by itself. An unconfigured probe may be considered successful by default. Thus, in a fictional service with a live gateway but an unavailable worker, “process alive” and “task completed” are separate outcomes. Record presence and result of each check, component revision and attempt ID; separately require the expected response to a practice task and readback of its exact target result. Startup, an open port or green readiness do not establish a business outcome or authority to retry. This illustrates evidence classification, not an instruction to change settings or restart a live service.

If a status check returns HTTP 429, the service is limiting request frequency; Retry-After may provide the waiting interval ([RFC 6585, §4](https://www.rfc-editor.org/rfc/rfc6585#section-4)). Pause checks within service rules and the agreed deadline. The end of the wait does not show that the original task failed or authorize resubmission. Automatically retry an action using a non-idempotent method only if that request is known to be idempotent or the original attempt is known not to have applied ([RFC 9110, §9.2.2](https://www.rfc-editor.org/rfc/rfc9110#section-9.2.2)), and current permission still covers it. Otherwise hold.

Fictional example: at 10:00 an assistant sent a progress notification for task A. At 10:00 a completed draft for task B appeared on a sample board. The notification concerns a different task, and no evidence says who created draft B. Cause: UNKNOWN. Do not credit draft B to the assistant. If a draft was already present before an automated action in another case, that action could not have caused its initial appearance.

A matching ID alone does not prove the cause either: the specific action and its link to the outcome need evidence. Establishing that link for one case does not prove time savings or general effectiveness. Those require separate comparable measurements.

These examples are invented; this is a review method, not a claim about a live workflow or measured business results.
