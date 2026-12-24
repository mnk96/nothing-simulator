(function () {
    'use strict';

    const stateEl   = document.getElementById('state');
    const ticksEl   = document.getElementById('ticks');
    const eventsEl  = document.getElementById('events');
    const uptimeEl  = document.getElementById('uptime');
    const logEl     = document.getElementById('log');
    const doNothing = document.getElementById('doNothing');
    const saveBtn   = document.getElementById('save');

    let ticks = 0;
    let events = 0;
    const startTime = Date.now();

    const nothingPhrases = [
        'ничего не произошло',
        'всё по-прежнему',
        'без изменений',
        'тишина',
        'пустота',
        'ничего',
        'как и было',
        'мир стабилен',
        'всё спокойно',
    ];

    function addLog(text) {
        const line = document.createElement('div');
        line.className = 'log-line';
        line.textContent = text;
        logEl.appendChild(line);
        logEl.scrollTop = logEl.scrollHeight;

        // ограничиваем лог 50 строками
        while (logEl.children.length > 50) {
            logEl.removeChild(logEl.firstChild);
        }
    }

    function update() {
        ticks++;
        const seconds = ((Date.now() - startTime) / 1000).toFixed(1);

        ticksEl.textContent = ticks;
        eventsEl.textContent = events;
        uptimeEl.textContent = seconds + 'с';
        stateEl.textContent = 'ничего';

        // раз в ~10 секунд пишем в лог, что ничего не происходит
        if (ticks % 20 === 0) {
            const phrase = nothingPhrases[Math.floor(Math.random() * nothingPhrases.length)];
            addLog(phrase);
        }
    }

    doNothing.addEventListener('click', () => {
        events++;
        eventsEl.textContent = events;
        const phrase = nothingPhrases[Math.floor(Math.random() * nothingPhrases.length)];
        addLog(phrase);
    });

    saveBtn.addEventListener('click', () => {
        const data = {
            состояние: 'ничего',
            тиков: ticks,
            событий: events,
            время_работы: ((Date.now() - startTime) / 1000).toFixed(1) + 'с',
            сохранено: new Date().toISOString(),
            комментарий: 'сохранено ничего',
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'nothing.json';
        a.click();
        URL.revokeObjectURL(url);
        addLog('ничего сохранено в nothing.json');
    });

    // основной цикл — раз в 500мс
    setInterval(update, 500);

    addLog('система готова');
})();
