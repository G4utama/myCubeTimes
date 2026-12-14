const createICTable = async () => {
    const data = await loadJsonData('IC.json');

    const years = ['2023', '2024', '2025', '2026'];

    const tableHtml = `
        <table>
            <tr>
                <th rowspan="2" colspan="2">Cube</th>
                ${years.map(y => `<th colspan="3">${y}</th>`).join('')}
            </tr>
            <tr>
                ${years.map(() => `<th>Pos</th><th>Sin</th><th>Avg</th>`).join('')}
            </tr>
            ${data.map(item => `
                <tr>
                    <td>${item.cube}</td>
                    <td><img style="width: 32px" src="assets/${item.cube}.png"></td>
                    ${years.map((_, i) => {
                        if (item.pos[i] === 'DNQ') {
                            return `<td style="color: red" colspan="3">${item.pos[i]}</td>`;
                        } else if (item.pos[i] === 'DNS') {
                            return `<td colspan="3">${item.pos[i]}</td>`;
                        } else if (item.pos[i] === null) {
                            return `<td colspan="3"></td>`;
                        }
                        return `
                            <td><span ${
                                item.pos[i] / item.total[i] <= 0.50 ? 'style="color: green;"' :
                                item.pos[i] / item.total[i] >= 0.75 ? 'style="color: red;"' :
                                ''
                            }>${item.pos[i]}</span><sub>/${item.total[i]}</sub></td>
                            <td>${item.sin[i] != null ? secondsToTime(item.sin[i]) : ''}</td>
                            <td>${item.avg[i] != null ? secondsToTime(item.avg[i]) : ''}</td>
                        `;
                    }).join('')}
                </tr>
            `).join('')}
        </table>
    `;
    document.getElementById('ICTable').innerHTML = tableHtml;
};
createICTable();