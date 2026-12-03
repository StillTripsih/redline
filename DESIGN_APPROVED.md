# Approved RedLine design

Reference: https://claude.ai/artifact/GptGDgKZbdRscAXzJTj9m7

Implementation target: supplied text handoff, 390 x 844. Vertical 16px day line, 24px page insets, 80px/200 main digits, 48px/200 secondary digits, 22px/600 current time. Primary action 80px high with 28px radius; icon targets at least 44px. Tokens: background #0A0A0B, accent #FF453A, ink #F5F5F7, muted #9A9AA0, control #141416, passive #2A2A2E, divider #232326. Preserve custom palettes and data.

Artifact could not be opened (HTTP403), so visual matching has not been verified. DOM integration is not browser rendering or an iPhone test.

## Latest override, 6.7
The user now requests bottom-up time (00 below, 24 above), more time labels, both countdowns in one row, a subdued start action and roomier secondary screens. These replace the earlier top-down/large-CTA specifications. Unknown time must not be labelled inactivity.


## 2026-12-03 · RedLine 6.8

Фиксированный указатель настоящего времени; шкала суток сдвигается шагами 10 минут, часы в заголовке идут в реальном времени. Убрано случайное увеличение двойным касанием пустой области, масштабирование двумя пальцами сохранено. Обратный отсчёт разминки — внизу по центру; выбор рабочего дня и сна в отдельном окне, ритуалы и календарный план доступны из настроек. Таймер и секундомер объединены переключателем. Выбор нескольких групп упражнений сохраняется, активная тренировка хранит снимок программы; следующая разминка через час после завершения.

Напоминание повторяет сигнал в открытом приложении до действия пользователя. Есть отключение сигнала, отмена, выполнение, перенос: 2/3/5/10/15/20 минут складываются, повторное нажатие добавляет значение (до 60 минут). В настройках звука — явное включение/тест; при блокировке браузером — повтор сигнала по нажатию. Надёжный будильник на заблокированном iPhone, серверная доставка push и виджет не реализованы в этом прототипе; оставлены на следующий этап.

Проверки: 142 теста, DOM-сценарии основных маршрутов, совместной работы таймеров и переноса 5+10 минут, сохранение данных. Визуальная проверка браузером и проверка физических звуков/жестов на iPhone не проводились. Обновление без переустановки, существующие записи и ключи сохраняются.
