function templateParser(para1: string, para2: any) {
  const split = para1.split(" ");

  const result = [];
  for (let i = 0; i < split.length; i++) {
    const innerSplit = split[i].split("");
    if (
      (innerSplit[0] && innerSplit[1]) === "{" &&
      (innerSplit[innerSplit.length - 1] &&
        innerSplit[innerSplit.length - 2]) === "}"
    ) {
      result.push({
        index: i,
        value: split[i]
          .split("")
          .filter((val) => {
            if (val === "{" || val === "}") {
              return;
            }
            return val;
          })
          .join(""),
      });
    }
  }
  for (let i = 0; i < result.length; i++) {
    let keyVal = result[i].value;

    split[result[i].index] = para2.keyVal;
  }

  return split.join(" ");
}
