# Как принять решение по пяти критериям, когда часть данных отсутствует

Оставить задачу одному человеку или разделить её между несколькими? Сначала запишите, какой результат вы хотите проверить. Человека, который сверит итог, считайте отдельно от исполнителей.

На каждый вопрос ответьте **да**, **нет** или **?**. «Нет» означает, что условие точно не выполнено. «?» означает, что для ответа не хватает факта. Рядом с каждой отметкой запишите основание.

## Пять вопросов

| № | Критерий | Когда ответить «да» |
|---|---|---|
| 1 | Независимость | Каждую часть можно закончить, не дожидаясь результата другой. Простое сложение готовых чисел при проверке допустимо. |
| 2 | Границы | Можно перечислить, что входит в каждую часть, без пропусков и двойного учёта. |
| 3 | Данные | Известно, какая версия исходных данных действует. Для начала работы в ней хватает сведений. |
| 4 | Проверяемый итог | Одной строкой можно описать результат и способ найти ошибку, в том числе при объединении частей. |
| 5 | Проверка человеком | Другой человек сможет к нужному сроку сверить итог с исходными данными и вернуть его на исправление. |

## Как выбрать

Читайте сверху вниз до первого подходящего условия.

1. **Пока не решать (UNKNOWN).** Остановитесь при любом «?» в пунктах 1–5 или при «нет» в пунктах 3–5. Запишите, что нужно выяснить или исправить, затем снова пройдите пять вопросов.
2. **Один исполнитель.** Ответы на вопросы 3–5 положительные, все факты известны, а в пункте 1 или 2 стоит «нет». Сохраните порядок шагов или целостность работы.
3. **Несколько исполнителей.** Все пять ответов «да». Работу можно разделить. Укажите границу частей и способ общей проверки.

Если части точно пересекаются, в пункте 2 ставьте «нет». Если ещё не знаете, пересекаются ли они, ставьте знак вопроса. Даже четыре «да» не компенсируют отсутствие проверяющего. Возможность разделить работу сама по себе не гарантирует экономии времени.

## Три вымышленных примера

Во всех трёх случаях другой человек готов проверить результат к сроку. Ответы записаны по порядку вопросов.

### 1. Места за столом

**Да · Да · ? · Да · Да → UNKNOWN**

Для каждого гостя нужно одно место. В списке взрослых шесть человек. В одной версии списка детей три имени, в другой — пять. Группы не пересекаются. Списки можно пересчитать отдельно, но неизвестно, какой список детей актуален.

Возможны **9 или 11 мест**. Если взять среднее, получится 10. Ни один из списков не даёт такого итога. Спросите у организатора, какой список детей использовать. Если он подтвердит пять имён, проверяющий сможет сверить 6 + 5 = 11. Тогда пересчёт двух групп можно разделить.

### 2. Страницы тетради с рецептами

**Нет · Да · Да · Да · Да → Один исполнитель**

Первый раздел ещё предстоит сверстать. Второй уже свёрстан, но номера страниц в нём нужно расставить так, чтобы нумерация шла без разрыва. Все рецепты и правила вёрстки известны. Начальный номер второго раздела зависит от того, на какой странице закончится первый.

Номер последней страницы появится в ходе работы. Если первый раздел заканчивается на странице 7, второй должен начаться со страницы 8. Проверяющий смотрит, нет ли пропуска или повтора на стыке.

### 3. Сок для пикника

**Да · Да · Да · Да · Да → Несколько исполнителей**

В одном кувшине 900 мл яблочного сока, в другом 700 мл грушевого. Нужны полные стаканы по 200 мл. Соки смешивать нельзя. Один человек считает стаканы яблочного сока, другой — грушевого.

Проверяющий складывает **4 + 3 = 7 полных стаканов**. В каждом кувшине осталось по 100 мл сока. Если сначала сложить объёмы, получится восемь стаканов, но для восьмого придётся нарушить условие.

**Запись решения**

Задача ___ · Ответы 1–5 ___ · Выбор ___ · Решающий факт или вопрос ___ · Кто и как проверит ___

---

# How to make a decision using five criteria when some information is missing

Should one person handle the task, or can several people split it? Start by writing down the result you want to check. Count the reviewer separately from the people doing the work.

Answer each question **Yes**, **No** or **?**. “No” means you know the condition is unmet. “?” means you need a fact before you can answer. Give a reason for each mark.

## Five questions

| No. | Criterion | When to answer “Yes” |
|---|---|---|
| 1 | Independence | Each part can be finished without waiting for another part’s result. The reviewer can still add up the finished counts. |
| 2 | Boundaries | You can list what each part covers without omissions or double counting. |
| 3 | Inputs | You know which version of the information is current, and it contains enough detail to begin. |
| 4 | Checkable result | In one line, you can state the result and how to spot an error, including an error in combining the parts. |
| 5 | Human review | Someone else can compare the result with the source information by the deadline and return it for correction. |

## How to choose

Read from the top and stop at the first rule that applies.

1. **Defer the decision (UNKNOWN).** Stop if you mark “?” anywhere in questions 1–5 or “No” in questions 3–5. Write down what needs clarification or correction, then revisit all five questions.
2. **One person.** Questions 3–5 are all “Yes”, no answer is unknown, and question 1 or 2 has a “No”. Keep the steps in sequence or keep the work together.
3. **Several people.** All five answers are “Yes”. You can split the work. Specify where each part ends and how to check the combined result.

If the parts overlap, mark question 2 “No”. If you do not yet know whether they overlap, use a question mark. Even four “Yes” answers cannot make up for a missing reviewer. Splitting a task does not guarantee that it will take less time.

## Three fictional examples

In each case, someone else can review the result by the deadline. Answers follow the order of the questions.

### 1. Seats at dinner

**Yes · Yes · ? · Yes · Yes → UNKNOWN**

Each guest needs one seat. The adult list has six names. One version of the children’s list has three names and the other has five. The groups do not overlap. You can count each group separately, but you do not know which children’s list is current.

You may need **9 or 11 seats**. The average of 10 matches neither list. Ask the host which children’s list is current. If the host confirms five names, the reviewer can check 6 + 5 = 11. Two people can then count the groups separately.

### 2. Pages in a recipe notebook

**No · Yes · Yes · Yes · Yes → One person**

Lay out the first section, then number the pages of the second section, which already has a layout. Page numbers must run continuously. All recipes and layout rules are available. The starting number for the second section depends on where the first section ends.

The layout determines the final page number. If the first section ends on page 7, the second section must start on page 8. The reviewer checks the boundary for a skipped or repeated number.

### 3. Juice for a picnic

**Yes · Yes · Yes · Yes · Yes → Several people**

One jug holds 900 ml of apple juice and another holds 700 ml of pear juice. Each full glass holds 200 ml. The juices must stay separate. One person counts glasses of apple juice and another counts glasses of pear juice.

The reviewer adds **4 + 3 = 7 full glasses**. Each jug has 100 ml left over. Adding the volumes first gives eight glasses, but filling the eighth would break the rule.

**Decision record**

Task ___ · Answers 1–5 ___ · Choice ___ · Deciding fact or open question ___ · Who will check it and how ___
