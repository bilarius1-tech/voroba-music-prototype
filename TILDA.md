# Перенос в Тильду

Каждая `<section>` в `v1/index.html` и `v2/index.html` = отдельный блок Тильды (комментарии `===== N. ... =====`).
Цвета, шрифты и отступы — в `:root` в `style.css` каждого варианта.

| Секция | Как собрать в Тильде |
|---|---|
| Шапка | ME301/ME604 или Zero-блок с якорями `#artist`, `#video`, `#music`/`#release`, `#roster`, `#talents`/`#casting`, `#contacts` |
| Первый экран | Zero-блок (v1: фото с `mix-blend-mode:multiply` на красном фоне; v2: HTML-элемент с Ferrofluid, см. ниже) |
| Артист / био | Zero-блок |
| Клип | Zero-блок + HTML-элемент с iframe (YouTube `youtube-nocookie.com/embed/CilujD04wjQ` или Rutube `rutube.ru/play/embed/9b1cf7bd02cc4caa950f649d53e379a1`), либо штатный блок видео VD |
| Релиз и плеер | Zero-блок + HTML-элемент с плеером (код `[data-player]` + `assets/proto.js`) или штатный аудиоплеер Тильды |
| Артисты издательства | Zero-блок или карточки (TE-серия) |
| «Мы ищем таланты» | Штатная форма Тильды (BF/Zero-форма): имя, о себе, ссылка, поле «Загрузка файла», контакт, чекбокс согласия; получатель — почта voroba-music1@yandex.ru. Шаги v2 — форма-квиз или Zero-форма со step-переключением |
| Контакты, подвал | Zero-блок |

## Ferrofluid (вариант 2, первый экран)
Файлы: `v2/assets/ferrofluid.js` (≈33 КБ), `v2/assets/hero-fx.js` (настройки), постер `img/ferro-poster.webp`.

1. Загрузить `ferrofluid.js` и `ferro-poster.webp` в Тильду (или на свой хостинг/CDN). Нельзя склеивать с чужими компонентами для продажи — лицензия MIT + Commons Clause.
2. Первый экран — Zero-блок: фон блока тёмный `#07070a`. Внутрь добавить элемент **HTML** на всю ширину/высоту блока (Container: Window, 100% × 100%), ниже текстовых слоёв:
```html
<div id="ferrofluid" style="position:absolute;inset:0;background:#07070a url(ССЫЛКА/ferro-poster.webp) center/cover"></div>
<style>#ferrofluid.ferrofluid-live{background-image:none!important}.ferrofluid-canvas{position:absolute;inset:0;width:100%;height:100%;display:block}</style>
<script src="ССЫЛКА/ferrofluid.js"></script>
<script>/* вставить содержимое v2/assets/hero-fx.js */</script>
```
3. Затемнение для читаемости текста — отдельный слой-фигура с радиальным градиентом (как `.hero__veil`).
4. Поведение: без WebGL2 и при «уменьшить движение» в системе остаётся статичный постер; на телефонах рендер с dpr 0.6; анимация останавливается, когда первый экран не виден (IntersectionObserver).
