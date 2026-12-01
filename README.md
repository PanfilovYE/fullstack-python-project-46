[![CI](https://github.com/PanfilovYE/fullstack-python-project-46/actions/workflows/ci.yml/badge.svg)](https://github.com/PanfilovYE/fullstack-python-project-46/actions/workflows/ci.yml)

# Вычислитель отличий (JS)

[![hexlet-check](https://github.com/PanfilovYE/fullstack-python-project-46/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/PanfilovYE/fullstack-python-project-46/actions)

Узнаете, как создавать cli приложения, парсить и форматировать данные в json, yaml. Научитесь проектировать архитектуру приложений. А также писать unit-тесты.

Учебный проект Хекслета: https://ru.hexlet.io/programs/fullstack-python
Как это должно работать: https://asciinema.org/a/Pe6QypnLEmFWssNAjCOJN1iii

## Стек

- JavaScript
- Node.js
- lodash

## Установка

```bash
git clone https://github.com/PanfilovYE/fullstack-python-project-46.git
cd fullstack-python-project-46
npm install
npm link
```

`npm link` нужен, чтобы команда `gendiff` была доступна в терминале. Без него утилиту можно запускать так: `node bin/gendiff.js`.

## Использование

```bash
gendiff [options] <filepath1> <filepath2>
```

Опции:
- `-V, --version` — вывести номер версии;
- `-f, --format <type>` — выбрать формат вывода (по умолчанию `stylish`);
- `-h, --help` — показать справку.

Пример сравнения двух плоских JSON-файлов:

```bash
gendiff file1.json file2.json
```

```
{
  - follow: false
    host: hexlet.io
  - proxy: 123.234.53.22
  - timeout: 50
  + timeout: 20
  + verbose: true
}
```

Демонстрация работы:

[![asciicast](https://asciinema.org/a/eL9QYG08TN7oPtdY.svg)](https://asciinema.org/a/eL9QYG08TN7oPtdY)

[![asciicast](https://asciinema.org/a/34bGWiSBc7ILKCnG.svg)](https://asciinema.org/a/34bGWiSBc7ILKCnG)

Пример сравнения файлов с вложенной структурой:

[![asciicast](https://asciinema.org/a/XgXUyfuGzkXZ17je.svg)](https://asciinema.org/a/XgXUyfuGzkXZ17je)

Пример вывода в формате plain:

[![asciicast](https://asciinema.org/a/jOLxcK8IH7wbAmOW.svg)](https://asciinema.org/a/jOLxcK8IH7wbAmOW)
---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.

Пример вывода в формате json:

[![asciicast](https://asciinema.org/a/PFvFc1eMw8sDcgvI.svg)](https://asciinema.org/a/PFvFc1eMw8sDcgvI)
