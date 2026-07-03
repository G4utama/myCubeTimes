const createTable = async () => {
    const data = await loadJsonData('time.json');

    const allSins = data.flatMap(item => item.sin.filter(v => v != null));
    const allAvgs = data.flatMap(item => item.avg.filter(v => v != null));
    const bestSin = Math.min(...allSins);
    const bestAvg = Math.min(...allAvgs);
    const worstSin = Math.max(...allSins);
    const worstAvg = Math.max(...allAvgs);

    const getCellStyle = (value, best, worst) => {
        if (value === best) return 'color: green; font-weight: bold;';
        if (value === worst) return 'color: red; font-weight: bold;';
        return '';
    };

    const tableHtml = `
        <table>
            <thead>
                <tr>
                    <th>Competition</th>
                    <th>Round</th>
                    <th>Min Sin</th>
                    <th>Min Avg</th>
                </tr>
            </thead>
            <tbody>
                ${data.map(item => {
                    const rowCount = Math.max(item.round.length, item.sin.length, item.avg.length);
                    
                    return Array.from({ length: rowCount }, (_, i) => `
                        <tr>
                            ${i === 0 ? `<td rowspan="${rowCount}" style="
                                color: ${
                                    item.compShort.slice(0,2) == "IC" ? 'black' :
                                    item.compShort.slice(0,2) == "EU" ? 'rgb(255, 204, 0)' : 
                                    ''};
                                font-weight: ${
                                    item.compShort.slice(0,2) == "IC" ? 'bold' :
                                    item.compShort.slice(0,2) == "EU" ? 'bold' :
                                     ''};
                                background: ${
                                    item.compShort.slice(0,2) === 'IC' ? 'linear-gradient(to right, rgb(0, 140, 69), rgb(244, 249, 255), rgb(205, 33, 42))' :
                                    item.compShort.slice(0,2) === 'EU' ? 'rgb(0, 51, 153' :
                                    ''
                                }
                            ">${item.comp + ' - ' + item.date}</td>` : ''}
                            <td style="font-weight: ${item.round[i] == "F" ? 'bold': ''}">${item.round[i] ?? ''}</td>
                            <td style="${getCellStyle(item.sin[i], bestSin, worstSin)}">${item.sin[i] != null ? secondsToTime(item.sin[i]) : ''}</td>
                            <td style="${getCellStyle(item.avg[i], bestAvg, worstAvg)}">${item.avg[i] != null ? secondsToTime(item.avg[i]) : ''}</td>
                        </tr>
                    `).join('');
                }).join('')}
            </tbody>
        </table>
    `;

    document.getElementById('timeTable').innerHTML = tableHtml;
};

createTable();
