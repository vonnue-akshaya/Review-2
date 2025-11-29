function ValidateHtml(str: string) {
  let split = str.split(">");
  const result = split.filter((str) => {
    const strSplit = str.split("");
    if (strSplit[0] === "<") {
      return str.replace("/", "");
    }
  });
}

ValidateHtml("<div><span>Hello</span></div>");
