function filterExpiredProduct(data: InputType) {
  const value = data.value.map((val) => {
    return {
      ...val,
      expire: date(String(new Date(val.expire))),
    };
  });

  const expireDate = date(String(new Date(data.expiresAt)));
  return value.filter((product, index) => {
    if (product.expire.year > expireDate.year) {
      return data.value[index];
    } else if (product.expire.year === expireDate.year) {
      if (product.expire.month > expireDate.month) {
        return data.value[index];
      } else if (product.expire.month === expireDate.month) {
        if (
          product.expire.date > expireDate.date ||
          product.expire.year === expireDate.year
        ) {
          return data.value[index];
        }
      }
    }
  });
}

function date(data: string | number) {
  const year = new Date(data).getFullYear();
  const month = new Date(data).getMonth();
  const date = new Date(data).getDate();
  return {
    year: year,
    month: month,
    date: date,
  };
}

interface InputType {
  value: Data[];
  expiresAt: number;
}
interface Data {
  productName: string;
  expire: string | number;
}
