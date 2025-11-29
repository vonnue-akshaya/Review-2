function templateParser(para1, para2) {
    var split = para1.split(" ");
    var result = [];
    for (var i = 0; i < split.length; i++) {
        var innerSplit = split[i].split("");
        if ((innerSplit[0] && innerSplit[1]) === "{" &&
            (innerSplit[innerSplit.length - 1] &&
                innerSplit[innerSplit.length - 2]) === "}") {
            result.push({
                index: i,
                value: split[i]
                    .split("")
                    .filter(function (val) {
                    if (val === "{" || val === "}") {
                        return;
                    }
                    return val;
                })
                    .join(""),
            });
        }
    }
    for (var i = 0; i < result.length; i++) {
        var keyVal = result[i].value;
        split[result[i].index] = para2.result[i].value;
    }
    return split.join(" ");
}
var template = "Hello {{name}}, you have {{count}} new messages.";
var key = { name: "John", count: 3 };
console.log(templateParser(template, key));
