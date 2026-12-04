(() => {
    const dateInZone = (date, timeZone) => {
        const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
            timeZone, year: 'numeric', month: '2-digit', day: '2-digit'
        }).formatToParts(date).map(({ type, value }) => [type, value]));
        return [parts.year, parts.month, parts.day].join('-');
    };
    const isCount = (value) => Number.isSafeInteger(value) && value >= 0;

    async function updateCounter() {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 8000);
        try {
            const response = await fetch('/analytics.json', {
                cache: 'no-store', signal: controller.signal
            });
            if (!response.ok) throw new Error('Statistics unavailable');
            const stats = await response.json();
            if (!isCount(stats.today) || !isCount(stats.total) || stats.total < stats.today) {
                throw new Error('Invalid statistics');
            }
            const updatedAt = new Date(stats.updatedAt);
            if (!Number.isFinite(updatedAt.getTime()) || !stats.timeZone || !stats.date) {
                throw new Error('Missing report date');
            }
            const currentDate = dateInZone(new Date(), stats.timeZone);
            // Never present yesterday's snapshot as today's count.
            document.getElementById('today-visits').textContent = stats.date === currentDate
                ? stats.today.toLocaleString('en-US') : '—';
            document.getElementById('total-visits').textContent = stats.total.toLocaleString('en-US');
            document.querySelector('.visitor-stats').title =
                'Recorded page views since December 4, 2026. Updated ' +
                updatedAt.toLocaleString() + '. Reporting may be delayed.';
        } catch (error) {
            document.querySelector('.visitor-stats').title = 'Page view statistics are temporarily unavailable.';
        } finally {
            clearTimeout(timeout);
        }
    }

    updateCounter();
})();
