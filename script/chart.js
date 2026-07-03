const createChart = async (elementId) => {
    const timeData = await fetch('time.json').then(r => r.json());

    const labels = [];
    timeData.forEach(comp => {
        const shortName = comp.comp.split(' ').slice(0, 2).join(' ');
        comp.round.forEach(r => labels.push(comp.compShort + ' - ' + r));
    });

    const sinData = timeData.flatMap(c => c.sin);
    const avgData = timeData.flatMap(c => c.avg);

    const isDark = matchMedia('(prefers-color-scheme: dark)').matches;
    const gridColor = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)';
    const tickColor = isDark ? 'rgba(255,255,255,0.6)'  : 'rgba(0,0,0,0.5)';

    const ctx = document.getElementById(elementId).getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [
                {
                    label: 'Single (sin)',
                    data: sinData,
                    borderColor: 'rgb(255, 0, 0)',
                    backgroundColor: 'rgba(42,120,214,0.08)',
                    borderWidth: 2,
                    borderDash: [],
                    pointRadius: 4,
                    pointBackgroundColor: 'rgb(255, 0, 0)',
                    pointBorderColor: isDark ? '#1a1a19' : '#ffffff',
                    pointBorderWidth: 2,
                    tension: 0
                },
                {
                    label: 'Average (avg)',
                    data: avgData,
                    borderColor: 'rgb(0, 255, 0)',
                    backgroundColor: 'rgba(237,161,0,0.08)',
                    borderWidth: 2,
                    borderDash: [5, 4],
                    pointRadius: 4,
                    pointBackgroundColor: 'rgb(0, 255, 0)',
                    pointBorderColor: isDark ? '#1a1a19' : '#ffffff',
                    pointBorderWidth: 2,
                    tension: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: true },
                tooltip: {
                    callbacks: {
                        label: ctx => `${ctx.dataset.label}: ${secondsToTime(ctx.parsed.y)}`  // ← changed
                    }
                }
            },
            scales: {
                x: {
                    grid: { color: gridColor },
                    ticks: { color: tickColor, font: { size: 11 }, maxRotation: 30, autoSkip: false }
                },
                y: {
                    grid: { color: gridColor },
                    ticks: {
                        color: tickColor,
                        font: { size: 11 },
                        callback: v => secondsToTime(v)  // ← changed
                    }
                }
            }
        }
    });
};

createChart('timeChart');
