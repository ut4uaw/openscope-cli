// The page's languages. English is the source: every text is written in
// English where it is used and looked up here, so a text without a
// translation shows in English. Setting names, their values, units and the
// device's own RUN / STOP stay as the CLI and the LCD write them.
//
// To add a language, add it to LANGS and give it a table in DICT (whole
// texts) and PHRASES (parts of the lines the server composes).

export const LANGS = { en: 'English', uk: 'Українська' };

const UK = {
  // top bar
  'Language': 'Мова',
  'Device mode': 'Режим приладу',
  'looking for the scope': 'пошук осцилографа',
  'Scope': 'Осцилограф',
  'Meter': 'Мультиметр',
  'Generator': 'Генератор',
  'Settings': 'Налаштування',
  'System': 'Система',
  'Switch the device to scope mode (m)': 'Перемкнути прилад у режим осцилографа (m)',
  'Switch the device to meter mode': 'Перемкнути прилад у режим мультиметра',
  'Switch the device to generator mode': 'Перемкнути прилад у режим генератора',
  "Open the device's settings menu": 'Відкрити меню налаштувань приладу',
  'Connecting': 'З’єднання',
  'Connected': 'З’єднано',
  'No device': 'Немає приладу',
  'Server offline': 'Сервер недоступний',
  '{fw} on {port}': '{fw} на {port}',
  'Lost the connection to openscope web. This page reconnects when the server is back.': 'Втрачено з’єднання з openscope web. Сторінка під’єднається знову, коли сервер повернеться.',
  'The server is not answering. Is openscope web still running?': 'Сервер не відповідає. Чи openscope web ще працює?',
  'on USB power: the battery is not measured while USB powers the scope': 'живлення від USB: поки воно є, заряд батареї не вимірюється',
  'battery {mv} mV': 'батарея {mv} mV',
  'battery not measured yet': 'заряд батареї ще не виміряно',
  'battery critical': 'критичний заряд батареї',
  'up {time}': 'працює {time}',
  'USB: {stalls} stalls, {heals} self-heals': 'USB: зупинок {stalls}, самовідновлень {heals}',
  'Generator on: {what}': 'Генератор увімкнено: {what}',

  // no device, unknown mode, settings menu
  'Waiting for the scope.': 'Очікування осцилографа.',
  'Waiting for the scope. Plug it in and switch it on; this page connects by itself.': 'Очікування осцилографа. Під’єднайте й увімкніть його; сторінка з’єднається сама.',
  'Reading the device…': 'Читання даних приладу…',
  'The device reports a mode this page does not know ({mode}).': 'Прилад повідомляє режим, якого ця сторінка не знає ({mode}).',
  'The scope is showing its settings menu. Move through it with the device keys below, or change any setting in the table.': 'Осцилограф показує меню налаштувань. Керуйте ним клавішами приладу внизу або змінюйте налаштування в таблиці.',

  // scope
  'Frozen': 'Заморожено',
  'Acquisition': 'Збір даних',
  'Run / Stop': 'Пуск / Стоп',
  'Run or stop acquisition (space)': 'Запустити або зупинити збір даних (пробіл)',
  'Horizontal': 'Розгортка',
  'Shorter time/div (←)': 'Менше часу на поділку (←)',
  'Longer time/div (→)': 'Більше часу на поділку (→)',
  'Shorter time per division': 'Менше часу на поділку',
  'Longer time per division': 'Більше часу на поділку',
  'Trigger': 'Синхронізація',
  'Trigger mode': 'Режим синхронізації',
  'Trigger edge': 'Фронт синхронізації',
  'Trigger source': 'Джерело синхронізації',
  'Trigger level': 'Рівень синхронізації',
  'Auto': 'Авто',
  'Normal': 'Звичайний',
  'Single': 'Разовий',
  'Rising ↑': 'Зростання ↑',
  'Falling ↓': 'Спад ↓',
  'From CH1': 'Від CH1',
  'From CH2': 'Від CH2',
  'Level': 'Рівень',
  'Level −5 ([)': 'Рівень −5 ([)',
  'Level +5 (])': 'Рівень +5 (])',
  'Trig': 'Синхр.',
  'level {n}': 'рівень {n}',
  'level {n}, code {code}': 'рівень {n}, код {code}',
  'code {code}, no volts on this range': 'код {code}, у цьому діапазоні вольтів немає',
  'View on this page': 'Вигляд на цій сторінці',
  'Divisions shown': 'Показано поділок',
  'Autofit': 'Автомасштаб',
  'Fit each trace into its band, as the device does with the autofit graticule (z)': 'Вписати кожну осцилограму у свою смугу, як прилад із сіткою autofit (z)',
  'Freeze': 'Заморозити',
  'Stop updating the trace on this page (f)': 'Не оновлювати осцилограму на цій сторінці (f)',
  'Save capture': 'Зберегти запис',
  'Download the capture on screen as CSV': 'Завантажити запис з екрана як CSV',
  'Keys': 'Клавіші',
  'Keyboard shortcuts (?)': 'Клавіатурні скорочення (?)',
  'On': 'Увімк.',
  'CH1 on or off (1)': 'Увімкнути або вимкнути CH1 (1)',
  'CH2 on or off (2)': 'Увімкнути або вимкнути CH2 (2)',
  'CH1 smaller volts per division': 'CH1: менше вольтів на поділку',
  'CH1 larger volts per division': 'CH1: більше вольтів на поділку',
  'CH2 smaller volts per division': 'CH2: менше вольтів на поділку',
  'CH2 larger volts per division': 'CH2: більше вольтів на поділку',
  'Position': 'Позиція',
  'Move CH1 down half a division': 'Опустити CH1 на пів поділки',
  'Move CH1 up half a division': 'Підняти CH1 на пів поділки',
  'Move CH2 down half a division': 'Опустити CH2 на пів поділки',
  'Move CH2 up half a division': 'Підняти CH2 на пів поділки',
  'Center': 'Центр',
  'Back to the middle': 'Повернути на середину',
  'device view: {view}': 'вигляд на приладі: {view}',
  'range {n}': 'діапазон {n}',
  'counts': 'відліки',
  'sample {n}': 'відлік {n}',
  'No measurements': 'Немає вимірювань',
  'Clipped': 'Обрізано',
  'previous setting': 'попереднє налаштування',
  '{n} captures/s': '{n} записів/с',
  'no new capture for {n} s': 'немає нового запису вже {n} с',
  'Waiting for the first capture.': 'Очікування першого запису.',
  'No capture to save yet.': 'Ще немає запису, який можна зберегти.',

  // meter
  'Function': 'Функція',
  'Continuity': 'Продзвонка',
  'Diode': 'Діод',
  'Capacitance': 'Ємність',
  'Temperature': 'Температура',
  'DC voltage': 'Постійна напруга',
  'AC voltage': 'Змінна напруга',
  'DC current (mA)': 'Постійний струм (mA)',
  'DC current (A)': 'Постійний струм (A)',
  'AC current (mA)': 'Змінний струм (mA)',
  'AC current (A)': 'Змінний струм (A)',
  'Resistance': 'Опір',
  'Diode test': 'Перевірка діодів',
  'Reading': 'Показ',
  'Relative': 'Відносно',
  'Show readings relative to the current one': 'Показувати значення відносно поточного',
  'Hold': 'Утримання',
  'Rel': 'Відн.',
  'Reset min/max': 'Скинути мін./макс.',
  "Clear the device's min, max and average": 'Скинути мінімум, максимум і середнє на приладі',
  'Device layout': 'Вигляд на приладі',
  'big': 'великі цифри',
  'graph': 'графік',
  'stats': 'статистика',
  'fuse': 'запобіжник',
  'limits': 'межі',
  'Log on this page': 'Журнал на цій сторінці',
  'No readings yet.': 'Показів ще немає.',
  "{n} reading since {time}. The device's raw BCD is kept next to each value.": 'Записано показів: {n}, початок о {time}. Поруч із кожним значенням зберігається BCD-код приладу.',
  "{n} readings since {time}. The device's raw BCD is kept next to each value.": 'Записано показів: {n}, початок о {time}. Поруч із кожним значенням зберігається BCD-код приладу.',
  'Save CSV': 'Зберегти CSV',
  'Clear': 'Очистити',
  'Min': 'Мін.',
  'Max': 'Макс.',
  'Average': 'Середнє',
  'Readings': 'Показів',
  'Update': 'Оновлення',
  'The chart fills as readings arrive.': 'Графік заповнюється в міру надходження показів.',
  'Only readings in range are charted (this one is {result}).': 'На графіку лише покази в межах діапазону (цей: {result}).',
  'none': 'немає',
  'underrange': 'нижче діапазону',
  'overrange': 'вище діапазону',
  'invalid': 'недійсний',
  'overload': 'перевантаження',
  'blank': 'порожньо',
  'continuity': 'продзвонка',

  // generator
  'ON': 'УВІМК.',
  'OFF': 'ВИМК.',
  'Frequency': 'Частота',
  'Amplitude': 'Амплітуда',
  'Duty': 'Заповнення',
  'Duty cycle': 'Коефіцієнт заповнення',
  'Output': 'Вихід',
  'Output on': 'Вихід увімкнено',
  'Output off': 'Вихід вимкнено',
  'The generator keeps running in every mode': 'Генератор працює далі в кожному режимі',
  'The output keeps running when the device changes mode.': 'Вихід працює й після зміни режиму приладу.',
  'Divide by 10': 'Поділити на 10',
  'Multiply by 10': 'Помножити на 10',
  'Divide frequency by 10': 'Поділити частоту на 10',
  'Multiply frequency by 10': 'Помножити частоту на 10',
  'Frequency in hertz, such as 1k or 2500': 'Частота в герцах, наприклад 1k або 2500',
  '1 Hz to 50 kHz in whole hertz. Type 2.5k or 440.': 'Від 1 Hz до 50 kHz, цілі герци. Введіть 2.5k або 440.',
  'The output spans 0 V to the amplitude. Duty applies to square and sawtooth.': 'Вихід змінюється від 0 V до амплітуди. Заповнення діє лише для прямокутної та пилкоподібної форм.',
  'Duty applies to square and sawtooth': 'Заповнення діє лише для прямокутної та пилкоподібної форм',
  'Waveform': 'Форма сигналу',
  'Sine': 'Синус',
  'Square': 'Прямокутна',
  'Sawtooth': 'Пилка',
  'Half-wave': 'Півхвиля',
  'Full-wave': 'Повна хвиля',
  'Step': 'Сходинки',
  'Reverse step': 'Сходинки вниз',
  'Exp rise': 'Експ. ріст',
  'Exp fall': 'Експ. спад',
  'Multi-tone': 'Мультитон',
  'Lorentz': 'Лоренц',
  'the timer produces {f}': 'таймер дає {f}',
  'sketch of the shape, not a capture': 'ескіз форми, а не запис',
  'sg.freq is already at its limit': 'sg.freq уже на межі',

  // device screen and keys
  'Device': 'Прилад',
  "The device's screen": 'Екран приладу',
  'Take a screenshot to see what the device shows.': 'Зробіть знімок, щоб побачити екран приладу.',
  'Take screenshot': 'Зробити знімок',
  'Taking screenshot…': 'Знімок робиться…',
  "Capture the device's screen (S)": 'Зняти екран приладу (S)',
  'Save PNG': 'Зберегти PNG',
  'After each key': 'Після кожної клавіші',
  'Take a new screenshot after each key press': 'Робити новий знімок після кожного натискання',
  'On a running scope the screenshot pauses RUN for a moment so the trace does not tear it.': 'Якщо осцилограф працює, знімок на мить призупиняє RUN, щоб осцилограма не розірвала зображення.',
  'Device keys': 'Клавіші приладу',
  'Up': 'Вгору',
  'Down': 'Вниз',
  'Left': 'Ліворуч',
  'Right': 'Праворуч',
  'Each key is one press on the device, as if you pressed it yourself. Power stays on the device.': 'Кожна клавіша — одне натискання на приладі, ніби ви натиснули її самі. Кнопка живлення доступна лише на приладі.',

  // settings table
  'All settings': 'Усі налаштування',
  'Setting': 'Налаштування',
  'Value': 'Значення',
  'Notes': 'Примітки',
  'Save settings to flash': 'Зберегти налаштування у flash',
  'Settings are saved by the device on its own schedule; this commits them now': 'Прилад зберігає налаштування за власним розкладом; ця кнопка записує їх негайно',
  'on': 'увімк.',
  'off': 'вимк.',
  'not reported': 'не повідомляється',
  'read-only': 'лише читання',
  '{a} to {b}': 'від {a} до {b}',
  'needs {mode} mode': 'потрібен режим «{mode}»',
  'Unavailable: {why}': 'Недоступно: {why}',
  'unknown setting': 'невідоме налаштування',
  'reported, not settable': 'лише повідомляється, змінити не можна',
  'no device': 'немає приладу',
  'The firmware also reports {n} key this tool does not know ({keys}); a newer openscope-cli may show them.': 'Прошивка також повідомляє невідомі цій програмі ключі, {n} ({keys}); новіша версія openscope-cli може їх показати.',
  'The firmware also reports {n} keys this tool does not know ({keys}); a newer openscope-cli may show them.': 'Прошивка також повідомляє невідомі цій програмі ключі, {n} ({keys}); новіша версія openscope-cli може їх показати.',

  // settings help (internal/params)
  'device mode (set with `openscope mode`)': 'режим приладу (змінюється через `openscope mode`)',
  'mode at power-on': 'режим після ввімкнення',
  'math channel': 'математичний канал',
  'trace persistence': 'післясвітіння осцилограми',
  'generation of the latest committed capture (0 = none)': 'номер останнього завершеного запису (0 = немає)',
  'timebase code 0x00-0x14 (reg 0x01)': 'код розгортки 0x00-0x14 (регістр 0x01)',
  'code in force in the FPGA': 'код, що діє у FPGA',
  'bench-measured; 0 = no trustworthy rate': 'виміряно на стенді; 0 = немає надійної частоти',
  'RUN / STOP': 'RUN / STOP',
  'autofit or true volts/div': 'автомасштаб (autofit) або справжні вольти на поділку (true)',
  'software display trigger': 'програмна синхронізація зображення',
  '-100..100': '-100..100',
  'trigger column 8..312': 'стовпець синхронізації 8..312',
  'reg 0x08 code in force': 'чинний код регістра 0x08',
  "trigger level in volts at the source's probe tip (EXP-89); absent without calibration": 'рівень синхронізації у вольтах на кінчику щупа джерела (EXP-89); без калібрування відсутній',
  'what the trigger chip shows': 'що показує індикатор синхронізації',
  'measurement strip preset': 'набір вимірювань у рядку',
  "channel the device's UP/DOWN adjust": 'канал, який змінюють UP/DOWN на приладі',
  'frontend range 0..9': 'вхідний діапазон 0..9',
  'dc / ac (gnd has no hardware path)': 'dc / ac (gnd апаратно не реалізовано)',
  'bench-measured gain; 0 = none': 'підсилення, виміряне на стенді; 0 = немає',
  'vertical position, LCD rows up: 26 per division (MOVE > Position)': 'вертикальна позиція в рядках LCD угору: 26 на поділку (MOVE > Position)',
  'where 0 V lands in record counts (EXP-89); absent without calibration': 'де у відліках запису лежить 0 V (EXP-89); без калібрування відсутнє',
  'relative mode': 'відносний режим',
  '1..50k, whole hertz (device rounds and clamps)': '1..50k, цілі герци (прилад округлює й обмежує)',
  'peak level 0..3.0 in 0.1 V steps; the output spans 0..amp': 'піковий рівень 0..3.0 з кроком 0.1 V; вихід змінюється в межах 0..amp',
  'always 0: the generator has no offset': 'завжди 0: генератор не має зміщення',
  '0..100, square and sawtooth only': '0..100, лише для square і sawtooth',
  'the generator keeps running in every mode': 'генератор працює далі в кожному режимі',
  'what TMR7 really produces; 0 while off': 'що насправді дає TMR7; 0, коли вимкнено',

  // help
  'Run or stop': 'Пуск або стоп',
  'Space': 'Пробіл',
  'Time/div shorter or longer': 'Менше або більше часу на поділку',
  'Switch the device to scope mode': 'Перемкнути прилад у режим осцилографа',
  'Channels': 'Канали',
  'Pick CH1 or CH2 for ↑ ↓ (or click its box)': 'Вибрати CH1 або CH2 для ↑ ↓ (або клацнути його блок)',
  'V/div larger or smaller': 'Більше або менше вольтів на поділку',
  'CH1 or CH2 on or off': 'Увімкнути або вимкнути CH1 чи CH2',
  'Coupling DC or AC': 'Зв’язок входу DC або AC',
  'Probe ×1 or ×10': 'Щуп ×1 або ×10',
  'Position up or down half a division': 'Позиція вгору або вниз на пів поділки',
  'Mode auto, normal, single': 'Режим: авто, звичайний, разовий',
  'Edge rising or falling': 'Фронт: зростання або спад',
  'Source CH1 or CH2': 'Джерело: CH1 або CH2',
  'Level −5 or +5': 'Рівень −5 або +5',
  'This page': 'Ця сторінка',
  'Show 10, 20 or 28 divisions': 'Показати 10, 20 або 28 поділок',
  'Vertical autofit': 'Вертикальний автомасштаб',
  'Freeze the trace': 'Заморозити осцилограму',
  'Screenshot of the device': 'Знімок екрана приладу',
  'These keys': 'Цей список',
  'Keys that change the device show the state it reads back. Presses add up while the device catches up; a blinking amber light is a change on its way. Volts and hertz appear only where the firmware has a measured gain or rate, and ~ marks a provisional value.': 'Клавіші, що змінюють прилад, показують стан, який він повертає. Натискання накопичуються, поки прилад їх наздоганяє; бурштиновий вогник блимає, доки зміна в дорозі. Вольти й герци з’являються лише там, де прошивка має виміряне підсилення або частоту, а ~ позначає попереднє значення.',
  'Close': 'Закрити',
};

// Mode names as the server writes them, for "the device is in meter mode".
const UK_MODE = { scope: 'осцилографа', meter: 'мультиметра', siggen: 'генератора', settings: 'налаштувань' };
const mode = m => UK_MODE[m] ?? m;
const UK_TIER = { measured: 'виміряно', provisional: 'попередньо', none: 'немає' };
const tier = x => UK_TIER[x] ?? x;

// Parts of the lines the server composes, applied in order. The server joins
// them in many ways ("cli: " + name + ": " + error + hint), so each part is
// replaced where it stands and the rest (names, numbers, ports) is kept.
const UK_PHRASES = [
  // results of writes
  [/^((?:cli: )?[\w.]+) (on|off)$/, (_, a, v) => `${a} ${UK[v]}`],
  [/ \(asked (.+?), the device has (.+?)\)$/, (_, a, b) => ` (запитано ${UK[a] ?? a}, на приладі ${UK[b] ?? b})`],
  [/([\w.]+) (on|off)(?= \(запитано)/, (_, a, v) => `${a} ${UK[v]}`],
  [/^((?:cli: )?)time\/div /, '$1розгортка '],
  [/^((?:cli: )?)trigger level /, '$1рівень синхронізації '],
  [/^((?:cli: )?CH[12]) position /, '$1: позиція '],
  [/: the device took the write but does not report the key/, ': прилад прийняв запис, але не повідомляє цей ключ'],
  [/([\w.]+) needs (\w+) mode \(the device is in (\w+)\)/, (_, n, a, b) => `${n}: потрібен режим ${mode(a)} (зараз режим ${mode(b)})`],
  [/the device is in (\w+) mode/, (_, m) => `прилад у режимі ${mode(m)}`],
  [/device in (\w+) mode/, (_, m) => `прилад у режимі ${mode(m)}`],
  [/settings saved to flash/, 'налаштування збережено у flash'],
  [/meter min\/max\/avg cleared/, 'мін./макс./середнє мультиметра скинуто'],
  [/screenshot taken/, 'знімок зроблено'],
  [/RUN paused for it/, 'для цього RUN призупинено'],
  [/RUN was paused for the capture and could not be restarted/, 'RUN призупинено для знімка, і його не вдалося запустити знову'],
  [/^not sent: /, 'не надіслано: '],
  [/^key press: /, 'натискання клавіші: '],
  [/^screenshot: /, 'знімок: '],
  [/^mode: /, 'режим: '],
  [/^action: /, 'дія: '],

  // refused requests
  [/busy: the device has not answered the last requests yet/, 'зайнято: прилад ще не відповів на попередні запити'],
  [/no state from the device yet/, 'прилад ще не повідомив свого стану'],
  [/ is not reported by this firmware/, ': ця прошивка не повідомляє такого налаштування'],
  [/ is already at its limit/, ' уже на межі'],
  [/ takes a value, not a step/, ': потрібне значення, а не крок'],
  [/ is read-only$/, ': лише читання'],
  [/unknown setting /, 'невідоме налаштування '],
  [/missing value/, 'немає значення'],
  [/ is not on\/off/, ' — не on/off'],
  [/ is not one of /, ' — не одне з: '],
  [/ is not a hex code/, ' — не шістнадцятковий код'],
  [/ is not a code \(0x10 or 16\)/, ' — не код (0x10 або 16)'],
  [/ is not an integer/, ' — не ціле число'],
  [/ is not a number/, ' — не число'],
  [/the device did not finish within 60 s/, 'прилад не завершив за 60 с'],

  // what the device refused, and why
  [/device refused (0x\w+)/, 'прилад відхилив $1'],
  [/this firmware does not know the command \(an older build without the remote-control surface\?\)/, 'ця прошивка не знає команди (старіша збірка без віддаленого керування?)'],
  [/; flash a firmware with the remote-control surface/, '; встановіть прошивку з віддаленим керуванням'],
  [/the scope has no real capture yet; the device never substitutes its demo trace/, 'справжнього запису ще немає; прилад ніколи не підставляє демонстраційну осцилограму'],
  [/not available in the current mode \(switch mode first\)/, 'недоступно в поточному режимі (спершу змініть режим)'],
  [/the device could not do it right now; nothing changed, try again/, 'прилад не зміг виконати це зараз; нічого не змінилося, спробуйте ще раз'],
  [/this firmware build does not implement it/, 'ця збірка прошивки цього не підтримує'],
  [/value out of range/, 'значення поза межами'],
  [/the hardware write did not take; nothing changed/, 'апаратний запис не вдався; нічого не змінилося'],
  [/this firmware does not know that setting/, 'ця прошивка не знає такого налаштування'],
  [/that value is reported, not settable/, 'це значення лише повідомляється, змінити його не можна'],
  [/the write started but did not finish in time; it MAY have taken \(read the state\)/, 'запис почався, але не завершився вчасно; він МІГ спрацювати (перевірте стан)'],
  [/; the request may already have acted, not re-sending/, '; запит міг уже спрацювати, повторно не надсилається'],
  [/; the page shows the value the device reports next/, '; сторінка покаже значення, яке прилад повідомить далі'],

  // the link
  [/no OpenScope found/, 'OpenScope не знайдено'],
  [/ on USB (\S+) \(AT32 virtual COM port\)/, ' на USB $1 (віртуальний COM-порт AT32)'],
  [/ \(is the scope on, running OpenScope, and plugged in\?\)/, ' (чи осцилограф увімкнено, під’єднано і чи працює на ньому OpenScope?)'],
  [/cannot open (\S+):/, 'не вдається відкрити $1:'],
  [/port in use by another process/, 'порт зайнятий іншим процесом'],
  [/device did not come back within (\S+)/, 'прилад не повернувся за $1'],
  [/port closed/, 'порт закрито'],
  [/port lost: /, 'порт втрачено: '],
  [/after reconnect: /, 'після повторного з’єднання: '],
  [/version check: /, 'перевірка версії: '],
  [/no reply to the binary protocol on (\S+): the firmware predates the remote protocol \(PR #41\), or the shell is busy; (`[^`]+`) shows what is running/, 'немає відповіді за двійковим протоколом на $1: прошивка старіша за віддалений протокол (PR #41) або оболонка зайнята; $2 покаже, що запущено'],
  [/timeout: no reply to (\S+) within (\S+)/, 'час вийшов: немає відповіді на $1 за $2'],
  [/timeout: (\d+) of (\d+) replies to (\S+) within (\S+)/, 'час вийшов: відповідей $1 з $2 на $3 за $4'],

  // screenshots
  [/the screen changed during the transfer/, 'екран змінився під час передавання'],
  [/screen dump corrupt in transit/, 'знімок пошкоджено під час передавання'],
  [/this firmware has no (`[^`]+`)/, 'ця прошивка не має $1'],

  // why there is no trace
  [/both channels are off: turn CH1 or CH2 on/, 'обидва канали вимкнено: увімкніть CH1 або CH2'],
  [/no capture yet \(the device never sends its demo trace\)/, 'запису ще немає (прилад ніколи не надсилає демонстраційну осцилограму)'],

  // scales and measurements
  [/range (\d+) is not calibrated/, 'діапазон $1 не калібровано'],
  [/range (\d+) has no measured volts\/div: raw counts only/, 'діапазон $1 не має виміряних вольтів на поділку: лише відліки'],
  [/\(range (\d+)\)/, '(діапазон $1)'],
  [/\bcounts \(діапазон/, 'відліки (діапазон'],
  [/\(code (0x\w+)\)/, '(код $1)'],
  [/no measured rate for this code/, 'для цього коду немає виміряної частоти'],
  [/hardware is at (0x\w+)/, 'апаратно діє $1'],
  [/^span (\d+) counts$/, 'розмах у відліках: $1'],
  [/^period (\S+) samples \(no rate\)$/, 'період у відліках: $1 (немає частоти)'],
  [/^mean (.+?)  min (.+?)  max (.+?) counts$/, 'середнє $1  мін. $2  макс. $3 (відліки)'],
  [/^mean (.+?)  min (.+?)  max (.+)$/, 'середнє $1  мін. $2  макс. $3'],
  [/^counts: no zero for this range, so no absolute volts$/, 'відліки: для цього діапазону немає нуля, тож немає й абсолютних вольтів'],
  [/^volts at the probe tip from the channel's zero \(EXP-89, about 0\.3 counts\) and gain (\w+)$/, (_, x) => `вольти на кінчику щупа за нулем каналу (EXP-89, близько 0.3 відліку) і підсиленням (${tier(x)})`],
  [/^gain (\w+) on bench unit #1; zero point uncalibrated$/, (_, x) => `підсилення: ${tier(x)} на стендовому приладі №1; нуль не калібровано`],
  [/^timebase rate (\w+)$/, (_, x) => `частота розгортки: ${tier(x)}`],
  [/^no samples outside the record-head defect$/, 'немає відліків поза дефектним початком запису'],
  [/^display and hardware timebase disagree: rate withheld$/, 'розгортка на екрані й апаратна не збігаються: частоту не показано'],
  [/^code (0x\w+) has no trustworthy sample rate: period in samples only$/, 'код $1 не має надійної частоти дискретизації: період лише у відліках'],
  [/^no repeating crossings \(flat, noise, or < 2 periods\)$/, 'немає повторних перетинів (рівна лінія, шум або менше 2 періодів)'],
];

const DICT = { uk: UK };
const PHRASES = { uk: UK_PHRASES };

let current = 'en';

export const lang = () => current;
// The locale for dates and times: the browser's own in English, as before.
export const locale = () => (current === 'en' ? undefined : current);

// pick chooses the language to start with: the saved one, else the first of
// the browser's languages the page has, else English.
export function pick(saved, wanted = navigator.languages ?? []) {
  if (Object.hasOwn(LANGS, saved ?? '')) return saved;
  for (const w of wanted) {
    const l = w.toLowerCase().split('-')[0];
    if (Object.hasOwn(LANGS, l)) return l;
  }
  return 'en';
}

// t translates a text and fills its {names} from vars.
export function t(s, vars) {
  s = String(s ?? '');
  const dict = DICT[current];
  let out = s;
  if (dict) {
    if (Object.hasOwn(dict, s)) out = dict[s];
    else if (!vars) for (const [re, to] of PHRASES[current]) out = out.replace(re, to);
  }
  return vars ? out.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : out;
}

// The texts written in index.html, remembered in English on the first call so
// any language can be applied over any other. Only texts a table knows are
// taken; the rest are values the page fills in itself.
let fixed = null;
const ATTRS = ['title', 'aria-label', 'alt'];

function collect(root) {
  const known = s => Object.values(DICT).some(d => Object.hasOwn(d, s));
  const out = [];
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const s = n.data.trim();
    if (known(s)) out.push(() => { n.data = n.data.replace(n.data.trim(), () => t(s)); });
  }
  for (const a of ATTRS) {
    for (const el of root.querySelectorAll(`[${a}]`)) {
      const s = el.getAttribute(a);
      if (!known(s)) continue;
      out.push(() => {
        el.setAttribute(a, t(s));
        // setEnabled keeps the plain title here while it shows a reason
        if (a === 'title' && el.dataset.title !== undefined) el.dataset.title = t(s);
      });
    }
  }
  return out;
}

// apply switches the page's own texts to language l. What app.js renders is
// up to app.js to render again.
export function apply(l) {
  fixed ??= collect(document.body);
  current = Object.hasOwn(LANGS, l) ? l : 'en';
  document.documentElement.lang = current;
  for (const f of fixed) f();
}
