const createPRTable = async () => {
    const data = await loadJsonData('../PR.json');

    const rows = [];
    let i = 0;
    while (i < data.length) {
        const cube = data[i].cube;
        let span = 1;
        while (i + span < data.length && data[i + span].cube === cube) {
            span++;
        }

        for (let j = 0; j < span; j++) {
            rows.push({
                ...data[i + j],
                rowspan: j === 0 ? span : 0,
                showPR: j === 0 
            });
        }
        i += span;
    }

    const tableHtml = `
        <table>
            <thead>
                <tr>
                    <th rowspan="2" colspan="2">Cube</th>
                    <th rowspan="2">Method</th>
                    <th colspan="2">Sin</th>
                    <th>Avg</th>
                </tr>
                <tr>
                    <th>PB</th>
                    <th>PR</th>
                    <th>PR</th>
                </tr>
            </thead>
            <tbody>
                ${rows.map(item => `
                    <tr>
                        ${item.rowspan > 0 ? `<td rowspan="${item.rowspan}">${item.cube}</td><td rowspan="${item.rowspan}"><img style="width: 32px" src="assets/${item.cube}.png"></td>` : ''}
                        <td>${item.method}</td>
                        <td>${item.sinPB != null ? secondsToTime(item.sinPB) : ''}</td>
                        ${item.showPR ? `
                            <td rowspan="${item.rowspan}">${item.sinPR != null ? secondsToTime(item.sinPR) : ''}</td>
                            <td rowspan="${item.rowspan}">${item.avgPR != null ? secondsToTime(item.avgPR) : ''}</td>
                        ` : ''}
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    document.getElementById('PRTable').innerHTML = tableHtml;
};
createPRTable();