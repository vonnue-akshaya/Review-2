function AnalyzeHeatmap(heatmap) {
    var spreadMap = heatmap.flat().sort(function (a, b) { return a - b; });
    var maxTemp = spreadMap[spreadMap.length - 1];
    var minTemp = spreadMap[0];
    var average = spreadMap.reduce(function (curr, acc) {
        return (acc = curr + acc);
    }, 0) / spreadMap.length;
    var hottestPoint = point(maxTemp, heatmap);
    var coldestPoint = point(minTemp, heatmap);
    return {
        maxTemp: maxTemp,
        minTemp: minTemp,
        averageTemp: average.toFixed(1),
        hottestPoint: hottestPoint,
        coldestPoint: coldestPoint,
    };
}
function point(para, heatmap) {
    for (var i = 0; i < heatmap.length; i++) {
        for (var j = 0; j < heatmap[i].length; j++) {
            if (para === heatmap[i][j]) {
                return [i, j];
            }
            else {
                continue;
            }
        }
    }
}
