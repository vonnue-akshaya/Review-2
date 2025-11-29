function ValidateHtml(str) {
    var split = str.split(">");
    var result = split.filter(function (str) {
        var strSplit = str.split("");
        if (strSplit[0] === "<") {
            return str.replace("/", "");
        }
    });
}
ValidateHtml("<div><span>Hello</span></div>");
