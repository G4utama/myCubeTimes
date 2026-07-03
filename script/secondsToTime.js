function secondsToTime(secondsStr) {
    const total = parseFloat(secondsStr);
    const minutes = Math.floor(total / 60);
    const seconds = (total % 60).toFixed(2).padStart(5, '0');

    if (minutes > 0) {
        return `${minutes}:${seconds}`;
    }
    return `${parseFloat(seconds).toFixed(2)}`;
}
