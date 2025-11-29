var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
function filterExpiredProduct(data) {
    var value = data.value.map(function (val) {
        return __assign(__assign({}, val), { expire: date(String(new Date(val.expire))) });
    });
    var expireDate = date(String(new Date(data.expiresAt)));
    console.log(expireDate);
    return value.filter(function (product, index) {
        if (product.expire.year > expireDate.year) {
            return data.value[index];
        }
        else if (product.expire.year === expireDate.year) {
            if (product.expire.month > expireDate.month) {
                return data.value[index];
            }
            else if (product.expire.month === expireDate.month) {
                if (product.expire.date > expireDate.date ||
                    product.expire.year === expireDate.year) {
                    return data.value[index];
                }
            }
        }
    });
}
function date(data) {
    var year = new Date(data).getFullYear();
    var month = new Date(data).getMonth();
    var date = new Date(data).getDate();
    return {
        year: year,
        month: month,
        date: date,
    };
}
var data = [
    {
        productName: "product-1",
        expire: "12-4-2025",
    },
    {
        productName: "product-3",
        expire: "10-4-2025",
    },
];
console.log(filterExpiredProduct({ value: data, expiresAt: 1764385871929 }));
