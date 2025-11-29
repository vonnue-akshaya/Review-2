function objectDifference(obj1, obj2) {
    var re = Object.entries(obj1);
    console.log(re);
}
objectDifference({ x: 1, y: 2, z: 3 }, { x: 1, y: 4, w: 5 });
