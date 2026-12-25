# BitEvo · Из заметки в проверяемую гипотезу / From note to testable hypothesis

**RU.** Вопрос «можно собирать карточки из заметок?» даёт идею, но не поручение. Демонстрация отвечает на «это работает на примере?», но сама по себе не отвечает на «это нужно людям?». У карточки должны быть независимые поля: какая возможность описана; что показала демонстрация; получено ли явное согласие владельца на конкретную задачу; измерялся ли результат у целевой группы.

**EN.** A question can suggest an opportunity without assigning work. A working demonstration establishes what happened in its fixture, not demand. Track four independent facts: the opportunity, the observed demonstration, explicitly assigned work, and a measured outcome for a defined group. A chat participant's enthusiasm does not substitute for the last two.

### Минимальная форма / Minimal form

- **Возможность / opportunity:** один вопрос и обратимый способ проверки. Example: “Can a weekly decision index make earlier design choices easier to find?”
- **Демонстрация / demonstration:** какой объект, при какой версии, что фактически получено? Если объекта нет, не пишите «демо готово». Record the exact version, artifact and observed result.
- **Поручение / assignment:** кто вправе поручить эту работу, какой следующий шаг одобрен, актуально ли решение? Treat an archive entry as historical evidence, never as current permission to act.
- **Проверка пользы / outcome test:** задача, группа, мера, единица и окно наблюдения одинаковы или сравнение не показываем. Missing group, time window or metric means “not comparable,” not zero.

### Пример / Example

Вымышленная команда предложила быстрый поиск решений и сделала демонстрацию на карточках. В протоколе нет поручения выполнить следующий этап и нет результата испытания с группой. Верная карточка: **«идея есть; демонстрация проверена; поручение не подтверждено; польза для группы не измерена»**. Не создавайте задачу автоматически. Можно подготовить ручной парный тест: один и тот же тип вопроса, один корпус, заранее выбранная мера «секунды до верного источника»; ошибочный источник не считать быстрым успешным ответом.

In this fictional example an idea and a demonstration exist. Neither a next-step assignment nor an outcome in a target group was recorded. A paired trial is a proposal, not a measured result: compare time to a *correct* source on matched questions; record wrong answers separately. Never convert an absent result into a failed trial.

**Проверка скорости / Timing check.** Задайте одинаковый лимит времени и критерий правильного источника до испытания. Для каждого начатого задания отдельно отмечайте правильный ответ, ошибку или истечение лимита. Долю правильных считайте по всем начатым заданиям, время до верного источника — отдельно только для успешных, с указанием их числа. Не превращайте отсутствующее наблюдение в неудачу. В условном примере 9/10 верных ответов с медианой 40 с и 3/10 с медианой 20 с нельзя объявить общим выигрышем скорости второго метода. Код ниже форматирует только доли успеха, не время. [NISTIR 7742, шаблон оценки](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir7742.pdf).

Set the same time limit and criterion for a correct source before the trial. For every attempted task, distinguish a correct answer, an error and a timeout. Report the proportion correct over all attempts and time to the correct source separately for successful attempts, including their number. Missing observations are not failures. A fictional comparison of 9/10 correct with a 40-second median and 3/10 with a 20-second median does not establish an overall speed gain for the second method. The formatter below handles success proportions, not elapsed-time data. [NISTIR 7742 scoring template](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir7742.pdf).

### Standalone reference / Автономный пример

This pure formatter reads no files, opens no network connection and creates no tasks. Boolean inputs mean that the caller already checked the named fact. A missing result and a negative result are distinct. Unit/cohort comparability is intentionally strict; a human can document a new aligned protocol rather than silently pooling unlike results.

~~~python
def card(*, idea, demo, assignment, trial):
    if any(type(flag) is not bool for flag in (idea, demo, assignment)):
        raise ValueError("explicit checked booleans required")
    outcome = "not measured"
    if trial is not None:
        a, b = trial
        keys = ("task", "group", "period", "metric", "unit")
        if not all(a.get(k) and a.get(k) == b.get(k) for k in keys):
            outcome = "not comparable"
        elif not all(type(x.get("successes")) is int and
                     type(x.get("cases")) is int and
                     0 <= x["successes"] <= x["cases"] and x["cases"] > 0
                     for x in (a, b)):
            outcome = "invalid count"
        else:
            # Two observed proportions, not a causal effect or proof of demand.
            outcome = ((a["successes"], a["cases"]), (b["successes"], b["cases"]))
    return (idea, demo, assignment, outcome)

assert card(idea=True, demo=True, assignment=False, trial=None) == (
    True, True, False, "not measured")
~~~

**Граница / Limit:** это метод описания доказательств и пример для документации. Он не проверяет реальные права и не подтверждает рынок, оплату или пользу продукта. This is not a live authorization system, market validation or an experiment on real people.

