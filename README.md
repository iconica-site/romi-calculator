# ROMI Calculator / Калькулятор ROMI

Небольшой локальный инструмент для оценки результатов маркетинга по валовой прибыли от оплаченных заказов. Не требует аккаунта, сервера или библиотек. Значения не отправляются на сервер.

**Запуск:** скачайте файлы репозитория и откройте `index.html` в браузере. Для проверки формул выполните `node --test calc.test.js`.

## Что делает

- ROMI = (валовая прибыль атрибутированных оплаченных сделок − полные расходы на маркетинг) / полные расходы на маркетинг.
- Полный CPL = расходы / квалифицированные лиды.
- Допустимый полный CPL = валовая прибыль на сделку × фактическая конверсия в оплату.
- Конверсия безубыточности = расходы / (лиды × валовая прибыль на сделку).
- В расчётах валовая прибыль на сделку равна среднему чеку × валовой марже.

Пример: 75 000 ₽ затрат, 30 лидов, 6 оплаченных сделок, 100 000 ₽ на сделку, маржа 40%. ROMI = 220%; фактический CPL = 2 500 ₽; допустимый CPL = 8 000 ₽; конверсия безубыточности = 6,25%. Числа иллюстративны.

Одна сделка на лид, выручка за вычетом возвратов; данные относятся к одной когорте и сопоставимому периоду. Инструмент не рассчитывает причинный вклад рекламы, налоги или чистую прибыль; не является гарантией будущих результатов. Неопределённые показатели отображаются как «—».

[Настройка сквозной аналитики и BI — ICONICA](https://iconica.site/services/analitika-slozhnaya-skvoznaya-analitika-bi-analitika)

## English

A small dependency-free local calculator for gross-profit-based return on marketing investment. Download the files and open `index.html` in a modern browser. It processes all entered figures on device, with no network calls or analytics scripts. All monetary inputs use RUB; the formulas also work with any single consistent currency. The Russian interface labels match the formulas below.

Enter total marketing spend, qualified leads, paid orders, average net sales revenue per paid order (after returns), and gross margin percentage. Assume no more than one paid order per lead.

Calculations:
- Gross profit = paid orders × average revenue per order × gross margin.
- ROMI = (gross profit − total marketing spend) / total marketing spend.
- Full CPL = spend / qualified leads.
- Break-even full CPL = current conversion rate × gross profit per order.
- Break-even conversion rate = spend / (qualified leads × gross profit per order).

Illustrative example: RUB 75,000 marketing cost, 30 leads, 6 orders, RUB 100,000 average revenue per order, 40% margin gives 220% ROMI, RUB 2,500 full CPL, RUB 8,000 break-even CPL and 6.25% break-even conversion. Undefined ratios show a dash. Rates above 100% indicate that break-even is impossible with the assumed lead pool and margin.

Use matching attribution and cohort definitions, consistent tax treatment, and verified financial and CRM records. Gross profit excludes marketing spend, which is deducted separately: this is not company-wide net income or a forecast. Tests: `node --test calc.test.js`.

[End-to-end analytics and BI services — ICONICA](https://iconica.site/services/analitika-slozhnaya-skvoznaya-analitika-bi-analitika)
