function AnalyzeHeatmap(heatmap: any) {
  const spreadMap = heatmap.flat().sort((a: number, b: number) => a - b);
  const maxTemp = spreadMap[spreadMap.length - 1];
  const minTemp = spreadMap[0];
  const average =
    spreadMap.reduce((curr: number, acc: number) => {
      return (acc = curr + acc);
    }, 0) / spreadMap.length;

  const hottestPoint = point(maxTemp, heatmap);
  const coldestPoint = point(minTemp, heatmap);

  return {
    maxTemp: maxTemp,
    minTemp: minTemp,
    averageTemp: average.toFixed(1),
    hottestPoint: hottestPoint,
    coldestPoint: coldestPoint,
  };
}

function point(para: number, heatmap: any) {
  for (let i = 0; i < heatmap.length; i++) {
    for (let j = 0; j < heatmap[i].length; j++) {
      if (para === heatmap[i][j]) {
        return [i, j];
      } else {
        continue;
      }
    }
  }
}
