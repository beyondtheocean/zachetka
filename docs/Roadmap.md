# Зачётка | IV квартал 2026 года

Цель на квартал - выпустить планировщик и подготовить экспорт списка работ. План разделён на три направления: логика приложения, интерфейс и контроль качества. Диаграмма показывает план, а [доска](https://github.com/users/beyondtheocean/projects/2) отражает фактическое состояние.

```mermaid
gantt
    title План выпуска версий 1.0 и 1.1
    dateFormat YYYY-MM-DD
    axisFormat %d.%m
    section Спринты
    Спринт 1 :s1, 2026-10-01, 14d
    Спринт 2 :s2, after s1, 14d
    Спринт 3 :s3, after s2, 14d
    Спринт 4 :s4, after s3, 14d
    Спринт 5 :s5, after s4, 14d
    Спринт 6 :s6, after s5, 14d
    section Ядро
    1 Модель :a, 2026-10-01, 14d
    3 Сроки :b, after a, 14d
    9 Формат CSV :csv, 2026-11-26, 14d
    section Интерфейс
    2 Форма :f, 2026-10-01, 14d
    4 Хранение :h, after a f, 14d
    5 Фильтры :g, after h b, 14d
    10 Выгрузка :x, after csv, 7d
    section Качество
    6 Тесты :t, after b, 14d
    7 Проверка сайта :w, after g t, 7d
    8 Сборка 1.0 :r, after w, 7d
    11 Приёмка 1.1 :q, after x r, 7d
    Резерв :reserve, after q, 8d
```

| Спринт | Задача | Команда | Баллы | Зависит от |
| --- | --- | --- | ---: | --- |
| 1 | [1. Описать модель учебной работы](https://github.com/beyondtheocean/zachetka/issues/1) | Ядро | 3 | - |
| 1 | [2. Собрать форму добавления работы](https://github.com/beyondtheocean/zachetka/issues/2) | Интерфейс | 5 | - |
| 2 | [3. Рассчитать сроки и порядок работ](https://github.com/beyondtheocean/zachetka/issues/3) | Ядро | 5 | [#1](https://github.com/beyondtheocean/zachetka/issues/1) |
| 2 | [4. Сохранять список в браузере](https://github.com/beyondtheocean/zachetka/issues/4) | Интерфейс | 3 | [#1](https://github.com/beyondtheocean/zachetka/issues/1), [#2](https://github.com/beyondtheocean/zachetka/issues/2) |
| 3 | [5. Показать прогресс и фильтры](https://github.com/beyondtheocean/zachetka/issues/5) | Интерфейс | 5 | [#3](https://github.com/beyondtheocean/zachetka/issues/3), [#4](https://github.com/beyondtheocean/zachetka/issues/4) |
| 3 | [6. Проверить расчёты автотестами](https://github.com/beyondtheocean/zachetka/issues/6) | Качество | 3 | [#3](https://github.com/beyondtheocean/zachetka/issues/3) |
| 4 | [7. Собрать сайт и проверить HTTP-ответы](https://github.com/beyondtheocean/zachetka/issues/7) | Качество | 3 | [#5](https://github.com/beyondtheocean/zachetka/issues/5), [#6](https://github.com/beyondtheocean/zachetka/issues/6) |
| 4 | [8. Настроить выпуск через GitHub Actions](https://github.com/beyondtheocean/zachetka/issues/8) | Качество | 5 | [#7](https://github.com/beyondtheocean/zachetka/issues/7) |
| 5 | [9. Подготовить выгрузку работ в CSV](https://github.com/beyondtheocean/zachetka/issues/9) | Ядро | 5 | [#4](https://github.com/beyondtheocean/zachetka/issues/4) |
| 6 | [10. Добавить кнопку выгрузки](https://github.com/beyondtheocean/zachetka/issues/10) | Интерфейс | 3 | [#9](https://github.com/beyondtheocean/zachetka/issues/9) |
| 6 | [11. Проверить экспорт и выпуск версии 1.1](https://github.com/beyondtheocean/zachetka/issues/11) | Качество | 3 | [#10](https://github.com/beyondtheocean/zachetka/issues/10), [#8](https://github.com/beyondtheocean/zachetka/issues/8) |

## Контроль зависимостей

В начале спринта проверяем связанные задачи. Пока результат предыдущего этапа не принят, зависимую задачу оставляем в очереди. Каждая команда ведёт одновременно не более двух задач. Перед закрытием сверяем критерий приёмки в Issue с работающей сборкой.

Для задачи №10 нужен согласованный формат файла из №9. Если команда ядра задерживает формат, разработчики интерфейса готовят макет кнопки, а команда качества переносит проверку №11 на соответствующее число дней. Резерв с 24 по 31 декабря покрывает до восьми дней задержки. Раз в неделю представители команд сверяют сроки и обновляют прогноз выпуска.
