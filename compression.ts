function compressionTool(str: string) {
  const split = str.split("");
  const mapSplit = split.map((str) => {
    if (typeof str == "string") {
      return true;
    } else if (typeof str == "number") {
      return false;
    }
  });

  const typeOfCompression = mapSplit.filter((val) => val === false);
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
