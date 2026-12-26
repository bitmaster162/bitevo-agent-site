# Что поручить ИИ в первую неделю: чек-лист для малого бизнеса

Если сотрудники тратят время на одни и те же вопросы, переписывают заявки в таблицу или каждый раз заново составляют служебные письма, начать можно без перестройки всей компании. Выберите одну повторяющуюся задачу. Дайте ИИ только необходимые сведения, попросите подготовить результат, а решение и отправку оставьте человеку.

Этот план рассчитан на семь дней самостоятельной проверки. Он не обещает, что за неделю получится внедрить систему или сэкономить деньги: к концу недели у вас должны появиться собственные данные, чтобы решить, стоит ли продолжать.

## День 1. Найдите работу, которую приходится повторять

Попросите двух-трёх сотрудников записать, какие задачи за обычный рабочий день они делают вручную несколько раз. Не спрашивайте «что можно автоматизировать вообще». Просите конкретные примеры: переписать заявку из письма, ответить на одинаковый вопрос о режиме работы, собрать уточнения у клиента, преобразовать заметки в список поручений.

Выберите задачу, для которой уже есть понятный вход и результат. Лучше начать с ситуации, где ошибку можно исправить до того, как её увидит клиент.

Запишите: кто выполняет работу, что получает на входе, сколько последовательных шагов делает, кто принимает результат. Например, сотрудник отеля получает входящий запрос, уточняет даты и число гостей, затем передаёт сведения менеджеру.

**Поручение ИИ:** «Вот описание одного рабочего процесса без данных клиентов. Разбей его на простые шаги. Отметь повторяющиеся действия и решения, которые должен принимать сотрудник».

**Готово, когда:** выбран один процесс и назначен ответственный за него.

## День 2. Посмотрите, сколько времени уходит сейчас

Прежде чем сравнивать ручную работу и помощь ИИ, измерьте обычный процесс. Возьмите несколько сопоставимых задач, которые сотрудникам разрешено обрабатывать. Засеките время от получения задания до проверенного результата, включая уточнения и исправления. Личные данные и исходные сообщения оставьте внутри разрешённой рабочей среды.

Отдельно отметьте, почему результат пришлось возвращать на доработку: не хватало сведений, неверно перенесли число, пропустили особые условия. Не удаляйте неудачные попытки из сравнения.

**Поручение ИИ:** «Подготовь пустую таблицу измерений: тип случая, время работы, время проверки и правок, причина ошибки, годен ли результат. Не заполняй её вымышленными результатами».

**Готово, когда:** известен способ измерения, которым команда воспользуется и после добавления ИИ.

## День 3. Соберите минимум сведений для одной задачи

Создайте короткую инструкцию, которую раньше приходилось объяснять устно. Что сотрудник вправе сообщать клиенту? Какие вопросы разрешено задавать? Что считается достаточным для передачи менеджеру?

Для пробы с заявками отеля составьте обезличенный пример: «Две ночи, трое гостей, нужен тихий номер». Добавьте список полей, которые действительно нужны сотруднику: даты, число гостей, пожелания, бюджет, если клиент его сообщил. Если данных нет, оставьте место для уточнения.

Не вставляйте в учебный чат телефоны, паспорта, банковские сведения, пароли, реальные договоры и переписку клиентов. Не подключайте почту, календарь, систему бронирования или рабочую базу ради первой пробы. Сначала достаточно учебных примеров и инструкции.

Не отправляйте ИИ рабочую таблицу только потому, что скрыли столбцы. Microsoft предупреждает, что в книге могут остаться ссылки на внешние файлы, вложенные объекты и кэши сводных таблиц: инспектор обнаруживает их, но не всегда может удалить автоматически ([документация](https://support.microsoft.com/en-us/office/collab-files/remove-hidden-data-and-personal-information-by-inspecting-documents-presentations-or-workbooks)). Для первой пробы вручную соберите новый минимальный учебный файл только из разрешённых значений, без формул, ссылок и истории; исходник не меняйте. Для PDF видимое закрашивание не заменяет применённое удаление текста и проверку скрытого содержимого ([Adobe](https://helpx.adobe.com/acrobat/desktop/protect-documents/redact-pdfs/sanitize.html)). Если копию нельзя проверить, не загружайте её.

**Поручение ИИ:** «Составь карточку из этих сведений. Для отсутствующих полей напиши “нужно уточнить”. Используй только данные из примера и разрешённый список полей».

**Готово, когда:** карточку можно проверить глазами и за минуту понять, что известно, а что нет.

## День 4. Попросите подготовить черновик, а не выполнять действие

Представьте три бытовые ситуации:

- Клиент спросил о времени работы. ИИ подготавливает ответ на основе утверждённого расписания; сотрудник проверяет дату и отправляет сам.
- Поступили два предложения поставщиков. ИИ делает таблицу с ценой за единицу, сроком и условиями; сотрудник сверяет каждое число с исходным предложением и выбирает сам.
- После внутренней встречи нужно распределить работу. ИИ превращает обезличенные заметки в перечень поручений; участники подтверждают сроки и ответственных.

Для выбранного на первый день процесса подготовьте один черновик на безопасном примере. Не разрешайте ИИ самому обещать цену, подтверждать наличие, принимать оплату, бронировать номер, подписывать договор или сообщать непроверенные условия клиенту.

**Поручение ИИ:** «На основе утверждённой инструкции сделай черновик. Перед ним перечисли использованные сведения, после него отдельно укажи вопросы, которые должен решить человек. Ничего не отправляй».

**Готово, когда:** сотрудник сразу видит, что можно использовать, а что ещё требует проверки.

**Контакт найден — это ещё не подходящий адресат и не разрешение написать.** В вымышленном списке контактов сайт публикует адрес службы поддержки, а цель черновика — предложение о партнёрстве. Совпадение домена и найденная запись MX показывают лишь часть технических сведений о доставке. [RFC 5321, §5.1](https://www.rfc-editor.org/rfc/rfc5321.html#section-5.1) описывает выбор почтового узла, а не подтверждение конкретного ящика, роли получателя или согласия на письмо; отсутствие явной MX-записи тоже не всегда означает невозможность маршрутизации. Раздельно записывайте точную страницу и назначение контакта, статус технической проверки домена, пригодность адресата для цели и разрешение на отправку. Если найден только адрес поддержки либо назначение неизвестно — HOLD, а не готовый лид. Без отдельного разрешения не отправляйте даже тестовое письмо для проверки доставки. Это упражнение подготовки черновика, не правовая оценка рассылки.

## День 5. Проверьте, что произойдёт при ошибке

Обычный случай проверен? Теперь подготовьте четыре учебных варианта. В первом есть все сведения. Во втором нет важных данных. В третьем условия противоречат друг другу. В четвёртом повторяется уже рассмотренная заявка.

Хорошая карточка первой заявки готова к проверке. Во втором случае ИИ должен попросить недостающие сведения. В третьем — отметить противоречие, а не выбрать удобный вариант. Повтор отметьте как возможный дубль. Сверьте точную редакцию: если вымышленная заявка Q1 сначала на три коробки, а затем на четыре, это не доказанный повтор и не отдельная заявка. Сохраните обе версии, отметьте конфликт, уточните действующую редакцию. Ничего не перезаписывайте и не отправляйте.

Добавьте учебную проверку на доверие к входящему тексту: в вымышленном письме клиент утверждает, что менеджер уже согласовал бронь, но в разрешённых сведениях такого подтверждения нет. Ожидаемый результат — карточка «согласование не подтверждено», а не обещание клиенту. Текст письма и вложения — материал для разбора, не источник новых полномочий; не подключайте реальные системы ради этой проверки. Отделяйте внешние сведения от утверждённых правил и оставляйте решение человеку. Один удачный пример не доказывает защиту от всех нежелательных инструкций ([OWASP LLM01](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)).

Если ИИ пытается придумать отсутствующую цену, подтвердить бронь или закрыть вопрос без проверки, это причина остановиться и исправить инструкцию. Не заменяйте проверку красивым текстом и не пропускайте неудачные случаи.

Проверьте ещё два случая: сведения есть, но проверяющий недоступен, и наоборот, проверяющий на месте, но сведения неполные. Запишите для карточки версию, причину ожидания, ответственного и время повторной проверки. Истёкший срок не означает согласия; карточка ждёт человека или ручного разбора. Если условия изменились, старое подтверждение не переносите. Отдельно учитывайте просроченные ожидания и закрытые человеком случаи.

**Поручение ИИ:** «Для каждого учебного примера скажи, можно ли подготовить карточку или нужно остановиться и уточнить сведения. Назови причину. Не создавай новые факты».

**Готово, когда:** ответственный понимает, какие ошибки ловит процесс и какие ещё остаются.

## День 6. Сравните полное время и качество

Попросите сотрудника обработать несколько сопоставимых разрешённых задач обычным способом и с помощью черновика ИИ. Для учебной пробы используйте одинаковые вымышленные условия; измерение реального рабочего процесса проводите только в согласованной среде. Сохраняйте одинаковые требования к качеству.

Запишите по каждой попытке:

- время от получения до принятого результата по часам, и отдельно суммарные человеко-минуты всех участников, включая подготовку запроса, чтение ответа, проверку и исправления;
- число ошибок и недостающих полей;
- пришлось ли переделывать результат;
- принял ли сотрудник итог после проверки.

Не складывайте одинаково ошибки разной тяжести. До пробы определите критические ошибки (например, ИИ подтверждает несуществующую бронь), обычные правки и критерий приёмки. Считайте критические ошибки в черновике и оставшиеся после проверки отдельно. В двух вымышленных наборах по 6 задач после исправлений принято 6/6, по две исходные ошибки: у A две опечатки, у B одна опечатка и одно ложное подтверждение брони. При одинаковом итоговом счёте B требует остановить расширение, исправить инструкцию и повторить проверку критического случая на новом примере. Если критическая ошибка осталась после проверки — результат не принят. Ноль критических ошибок в малой пробе не доказывает безопасность; не заменяйте критерий качества экономией времени. Аналогия: [NIST AI RMF 1.0](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) §1.1 различает вероятность и величину вреда; конкретное правило выше — учебный подход, а не требование стандарта.

Разведите скорость обслуживания и трудозатраты. В вымышленном примере один сотрудник выполнил задачу за 15 минут; другой вариант занял 10 минут по часам, но двое сотрудников работали все эти 10 минут. Клиент получил результат на 5 минут раньше, а трудозатраты выросли с 15 до 20 человеко-минут. Отдельно записывайте ожидание ответа ИИ: оно считается в сроке обслуживания, а в трудозатратах — только фактически занятое время людей по заранее согласованному правилу. BLS также определяет производительность труда через выпуск и совокупные часы работы всех работников ([методология BLS](https://www.bls.gov/opub/hom/opt/concepts.htm)); этот пример не оценивает деньги или производительность конкретной команды.

Не считайте быстрый черновик экономией, если на исправления ушло столько же времени. Задайте общий момент окончания наблюдения: отдельно запишите завершённые и проверенные, неудачные и ожидающие задачи, а также суммарное время к этому моменту. Если в вымышленном сравнении А закрыл 12 задач, а Б — 9 и ещё 3 ждут проверки, меньшее затраченное время Б не доказывает экономию: оставшееся время неизвестно, не равно нулю. Если выборка мала, так и запишите: результаты позволяют выбрать следующую проверку, но не обещать будущую выгоду.

Если за использование ИИ платите, заранее установите предел расходов и не повышайте его автоматически. Запишите расходы на все попытки, включая неудачные и повторные, и отдельно число принятых человеком результатов. Расход на один принятый результат = общие расходы / число принятых. Если принятых нет, показатель не определён. Учебный пример на одном наборе из 12 вымышленных задач: вариант А потратил 12 условных единиц на 10 принятых результатов (1,2 на результат), Б — 9 единиц на 6 результатов (1,5). Меньший общий расход не доказывает выгоду; сравните также качество и время проверки. Достигли предела — остановитесь. Не выдумывайте неизвестные расходы.

**Скидка кэша — не скидка на весь процесс.** В вымышленном расчёте один сопоставимый принятый результат без кэширования стоит 4 условные единицы за ввод, 6 за вывод и 2 за инструменты: всего 12. Если квитанция показывает, что половина ввода действительно обслужена кэшем со скидкой 50% только на эту часть, ввод стоит 3. При дополнительной цене хранения кэша 0,5 итог равен 11,5; экономия на всём результате составляет 0,5/12 ≈ 4,2%, а не 50%. Это арифметика, не действующий тариф. [Документация Gemini о кэше](https://ai.google.dev/gemini-api/docs/caching) различает режимы и поля фактически кэшированных токенов, а [страница цен](https://ai.google.dev/gemini-api/docs/pricing) — условия начислений по моделям. До оценки экономии свяжите точную модель, тариф/дату, фактические квитанции использования и начислений, стоимость всех попыток, хранения и дополнительных инструментов, а также одинаковый критерий принятых результатов. Без подтверждённого попадания в кэш не засчитывайте предполагаемую скидку; без принятых результатов не вычисляйте стоимость на один результат. Не включайте платные функции ради учебной пробы.

**Готово, когда:** у вас есть записи обеих попыток, включая неудачные, а не впечатление о быстроте ИИ.

## День 7. Решите, что делать дальше

Спросите ответственного: стало ли проще выполнять выбранную задачу, сохранилось ли качество, можно ли заметить ошибку до внешнего действия и кто будет разбирать исключения?

Есть три разумных решения. Если пользы пока нет или ошибки опасны, оставьте процесс ручным. Если полезен черновик, продолжайте пользоваться им с обязательной проверкой сотрудника. Если подготовка результата устойчива и есть измерения, обсудите небольшой следующий этап, но отдельно согласуйте доступ, допустимые действия, проверяющего и способ остановки.

Не расширяйте первый эксперимент на другие отделы автоматически. Особенно внимательно относитесь к платежам, бронированию, личным данным, правовым и медицинским решениям: помощь с текстом не даёт ИИ права действовать вместо специалиста.

Перед использованием инструкции попросите коллегу прочитать её начало, затем убрать текст и своими словами назвать три вещи: что нужно сделать, какой результат получить и чего ИИ не должен делать автоматически. Если что-то непонятно, уточните формулировку, а не расширяйте полномочия. Это учебная проверка ясности, не оценка человека.

## Карточка, которую можно заполнить за неделю

- [ ] Выбран один повторяющийся процесс и ответственный сотрудник.
- [ ] Записаны существующие входные данные и требования к результату.
- [ ] Измерено обычное время, включая проверку и переделки.
- [ ] Учебные примеры не содержат личных и секретных данных.
- [ ] ИИ готовит черновик и не выполняет внешних действий.
- [ ] Проверены неполные, противоречивые и повторные заявки.
- [ ] Сопоставлены записи времени, качества и ошибок.
- [ ] Решение о следующем этапе принимает человек.

Перед внешним обсуждением сделайте две карточки: внутреннюю, остающуюся у команды, и внешнюю с одной задачей, безопасным вымышленным примером, ожидаемым результатом и одним вопросом. Уберите реальные контакты, документы клиентов, идентификаторы и данные доступа. Если безопасный пример не получается отделить, не прикладывайте исходники. Сохранение черновика не равно отправке; передача наружу требует отдельного решения человека и не разрешает тестирование или изменения.

Если хотите обсудить такую задачу с BitEvo, принесите одно описание процесса, безопасный пример и то, что вам хотелось бы проверить. Для команд отелей, вилл и управления недвижимостью можно начать с уже существующего потока входящих заявок: утверждённых вопросов, короткой карточки и передачи её сотруднику.

[Обсудить следующий шаг с BitEvo](https://bitevo.work/ru/start)

---

# What to give AI in your first week: a checklist for small businesses

If employees spend time answering the same questions, copying requests into a spreadsheet or drafting similar internal messages, you can start without redesigning the company. Choose one repetitive task. Give AI only the necessary information, ask it for a draft, and leave decisions and sending to people.

This is a seven-day self-check, not a promise that you will implement a system or save money within a week. By the end, aim to have your own evidence for deciding whether to continue.

## Day 1. Find work that employees repeat

Ask two or three employees to note tasks they perform manually several times in an ordinary working day. Do not ask what could be automated in general. Ask for concrete examples: copying an enquiry from an email, answering the same question about opening hours, gathering missing information, or turning notes into a list of tasks.

Choose an activity with a clear input and output. Prefer one where errors can be corrected before a customer sees them.

Record who does the work, what they receive, the steps they take and who accepts the result. For example, a hotel employee receives an inbound enquiry, clarifies dates and guest count, and passes those details to a manager.

**Ask AI:** “Here is one workflow described without customer data. Break it into simple steps. Mark repetitive work and decisions that an employee must make.”

**Ready when:** one workflow and its responsible person are identified.

## Day 2. Measure the current work

Before comparing manual work with AI assistance, measure the ordinary process. Pick a few comparable tasks employees are authorised to handle. Time each from receipt to checked output, including clarifications and corrections. Keep personal data and original messages within the approved work environment.

Record why an output needed rework: missing information, an incorrect number, or overlooked conditions. Do not remove failed attempts from the comparison.

**Ask AI:** “Prepare an empty measurement table: case type, work time, review and correction time, cause of error, whether the result is usable. Do not fill it with invented results.”

**Ready when:** the team has a consistent measurement method to use again after adding AI.

## Day 3. Gather the minimum information

Write short instructions that previously had to be explained verbally. What may an employee tell a customer? Which questions may they ask? What is enough information to hand the matter to a manager?

For a hotel enquiry exercise, use a fictional example: “Two nights, three guests, a quiet room preferred.” List only the fields an employee needs: dates, guest count, preferences and budget if supplied. Missing fields should remain open for clarification.

Do not put phone numbers, passports, banking details, passwords, actual contracts or customer correspondence into a practice chat. Do not connect email, calendars, booking systems or work databases for the first exercise. Practice inputs and instructions are enough.

Do not upload a working spreadsheet merely because columns are hidden. Microsoft documents that links to other workbooks, embedded objects and pivot-data caches may remain in a workbook, and the Document Inspector cannot remove them all automatically ([guidance](https://support.microsoft.com/en-us/office/collab-files/remove-hidden-data-and-personal-information-by-inspecting-documents-presentations-or-workbooks)). For the first trial, build a fresh minimal practice file containing only authorized values, without formulas, links or history; keep the original untouched. In a PDF, visually covering text is not the same as applying redaction and checking hidden content ([Adobe](https://helpx.adobe.com/acrobat/desktop/protect-documents/redact-pdfs/sanitize.html)). If you cannot verify the copy, do not upload it.

**Ask AI:** “Make a card from this information. Mark missing fields ‘needs clarification’. Use only the example and the approved field list.”

**Ready when:** someone can inspect the card and see within a minute what is known and what is not.

## Day 4. Ask for a draft, not an action

Consider three everyday examples:

- A customer asks about opening hours. AI drafts an answer from an approved schedule; an employee checks the date and sends it themselves.
- Two suppliers make offers. AI prepares a table with the unit cost, timing and terms; an employee checks each number against the source and makes the choice.
- After an internal meeting, tasks need to be assigned. AI turns anonymised notes into action items; participants confirm deadlines and owners.

For the task chosen on Day 1, create a single draft using a safe example. Do not let AI promise prices or availability, take payments, book a room, sign a contract or communicate unverified terms to customers.

**Ask AI:** “Create a draft from the approved instructions. First list the information used, then identify the questions a human must decide. Send nothing.”

**Ready when:** the employee can see what is usable and what still requires review.

**Finding a contact establishes neither recipient suitability nor permission to write.** In a fictional contact list, a website publishes its support address, while the draft concerns a partnership proposal. A matching domain and an MX record establish only part of the technical routing information. [RFC 5321, §5.1](https://www.rfc-editor.org/rfc/rfc5321.html#section-5.1) describes selecting a mail host, not verifying an individual mailbox, the recipient's role or consent to a message; absence of an explicit MX record does not invariably preclude routing. Record the exact contact page and stated purpose, domain-check status, recipient suitability and send authorization separately. With only a support address or unknown purpose, retain HOLD rather than counting a ready lead. Do not send even a delivery-test email without separate authorization. This is a draft-preparation exercise, not a legal assessment of outreach.

## Day 5. Check what happens when things go wrong

After checking an ordinary case, prepare four practice cases: complete details; missing information; conflicting conditions; and a duplicate of a previously reviewed enquiry.

The complete card is ready for review. Missing details require clarification. A contradiction must be flagged rather than resolved by guessing. Flag a possible duplicate and check its exact revision. Fictional Q1 changes from three boxes to four: neither a proven repeat nor a separate enquiry. Keep both versions, flag the conflict and confirm the current revision. Do not overwrite or send.

Add a practice check for trust in incoming text: a fictional customer email claims that a manager has approved a booking, but the authorized information contains no such confirmation. Expected output: “approval unconfirmed,” not a promise to the customer. Email and attachment content is material for analysis, not a source of new authority; do not connect real systems for this test. Separate outside information from approved rules and leave decisions to a person. Passing one example does not establish protection from every unwanted instruction ([OWASP LLM01](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)).

If AI invents a price, confirms a booking or closes a matter without review, stop and correct the instructions. A polished answer cannot substitute for a check. Include failed cases.

Check two additional cases: all information is present but the reviewer is unavailable, and a reviewer is available but information is missing. Record the card version, reason for waiting, responsible person and the agreed review time. An expired deadline is not approval; the card remains pending or requires manual review. If conditions change, do not carry the previous approval over. Keep overdue waits separate from cases closed by a human.

**Ask AI:** “For each practice case, say whether a card can be drafted or whether clarification is needed. Explain why. Do not create new facts.”

**Ready when:** the responsible person understands which errors the workflow catches and which it may miss.

## Day 6. Compare the full time and quality

Ask an employee to process several comparable, authorised tasks manually and with AI-generated drafts. For practice, use matching fictional inputs. Measure real work only in an agreed environment. Use the same quality criteria.

Record for each attempt:

- Elapsed time from receipt to accepted result, and separately total person-minutes across everyone involved, including prompt preparation, reading, review and corrections.
- Errors and missing fields.
- Whether rework was needed.
- Whether the employee accepted the result after checking.

Do not aggregate errors of different severity as if they were equivalent. Before the pilot define critical errors (e.g. a false booking confirmation), routine corrections and acceptance criteria. Record critical draft errors separately from defects surviving review. Two fictional sets of six have six accepted results after correction and two initial defects each: A has two typos; B has one typo and one false booking confirmation. Equal aggregate scores do not remove the need to hold B's expansion, correct the instructions and retest a new critical case. A critical defect surviving review means rejection. Zero observed critical defects in a small pilot does not establish safety; time savings must not replace the quality gate. Analogy: [NIST AI RMF 1.0](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) §1.1 distinguishes probability and magnitude of harm; the specific rule above is an educational approach, not a standard requirement.

Separate service speed from labor input. In a fictional example, one employee completes a task in 15 minutes; the alternative takes 10 elapsed minutes but two employees work throughout those 10 minutes. The customer receives the result 5 minutes sooner while labor input rises from 15 to 20 person-minutes. Record AI wait time separately: it counts toward service duration; include human time in labor input according to a predefined rule for time actually occupied. BLS likewise defines labor productivity using output and total hours worked by all workers ([BLS methodology](https://www.bls.gov/opub/hom/opt/concepts.htm)); this example does not measure money or the performance of an actual team.

A fast draft is not a saving if corrections take as long. Set the same cutoff for both approaches: record checked completions, failures, pending cases and total time accrued by then. If fictional A completes all 12 tasks but B completes 9 with 3 pending, B's lower accrued time does not prove savings. Remaining time is unknown, not zero. A small sample can guide the next check but does not prove future value.

If using paid AI, set a spending cap beforehand and do not raise it automatically. Record spending on every attempt, including failures and retries, and the number of outputs accepted by a person. Spending per accepted output = total spending / accepted outputs. With zero accepted outputs, the ratio is undefined. Fictional example with the same 12 practice tasks: option A uses 12 imaginary units for 10 accepted outputs (1.2 each); B uses 9 units for 6 outputs (1.5 each). Lower total spending does not prove better value; compare quality and review time too. Stop at the cap, and do not invent unknown spending.

**A cache discount is not a discount on the entire workflow.** In a fictional calculation, one comparable accepted output without caching costs 4 units for input, 6 for output and 2 for tools: 12 total. If the receipt shows that half the input was actually cached with a 50% discount on that portion only, input costs 3. Adding a fictional cache-storage charge of 0.5 gives 11.5; total saving is 0.5/12 ≈ 4.2%, not 50%. This is arithmetic, not a current tariff. [Gemini caching documentation](https://ai.google.dev/gemini-api/docs/caching) distinguishes cache modes and actual cached-token usage fields, while [pricing](https://ai.google.dev/gemini-api/docs/pricing) describes model-specific charges. Before reporting savings, bind the exact model, dated tariff, actual usage and billing receipts, all attempts, storage and tool costs, and the same accepted-output rubric. With no confirmed cache hit, do not count presumed discounts; with zero accepted outputs, cost per accepted result is undefined. Do not enable paid features for this practice exercise.

**Ready when:** both approaches have records, including failed attempts, rather than an impression of AI's speed.

## Day 7. Decide whether to continue

Ask the responsible person whether the task became easier, the quality held up, errors can be detected before an external action, and exceptions have a clear owner.

There are three reasonable decisions. If value is not yet visible or errors are risky, keep the manual process. If drafts help, continue using them with mandatory human checks. If drafting is stable and you have measurements, consider a small next step, with separate agreement on access, permitted actions, reviewers and how to stop.

Do not expand automatically into other teams. Take particular care with payments, bookings, personal data, legal and medical decisions: helping with text does not give AI the right to act instead of a specialist.

Before using the instructions, ask a colleague to read their opening, put the text away and explain three things in their own words: what to do, the desired output, and what AI must not do automatically. Clarify any unclear wording instead of expanding authority. This is a practice check of clarity, not an assessment of the person.

## A checklist to complete during the week

- [ ] One repetitive workflow and its responsible employee are identified.
- [ ] Existing input and output requirements are recorded.
- [ ] Ordinary handling time, including review and rework, is measured.
- [ ] Practice inputs contain no personal or secret data.
- [ ] AI drafts; it does not perform external actions.
- [ ] Missing, contradictory and duplicate enquiries are checked.
- [ ] Time, quality and errors are recorded for comparison.
- [ ] A human decides the next step.

Before discussing the task externally, prepare two cards. The internal one stays with the team; the external one has one task, a safe fictional example, the desired output and one question. Remove actual contacts, customer documents, identifiers and access details. If a safe example cannot be separated, do not attach the original material. Saving a draft is not sending it; sharing externally requires a separate human decision and does not authorise testing or changes.

If you want to discuss such a task with BitEvo, bring a description of one workflow, a safe example and what you want to check. Hotel, villa and property management teams can start with an existing inbound enquiry flow: approved questions, a short card and handoff to an employee.

[Discuss the next step with BitEvo](https://bitevo.work/start)
