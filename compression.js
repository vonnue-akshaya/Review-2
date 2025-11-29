function compressionTool(str) {
    var split = str.split("");
    var mapSplit = split.map(function (str) {
        if (typeof str == "string") {
            return true;
        }
        else if (typeof str == "number") {
            return false;
        }
    });
    var typeOfCompression = mapSplit.filter(function (val) { return val === false; });
    console.log(typeOfCompression);
    //   if (typeOfCompression.length > 0) {
    //     decrypt();
    //   } else {
    //     encrypt();
    //   }
}
// function decrypt(string: string[]) {
// }
compressionTool("aa5bbbbcc");
