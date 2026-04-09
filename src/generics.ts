const returValue = <T>(value: T): T => value;
const mensage = returValue<string>("hello word");
const count = returValue<number>(5);

function getFisrtValueFromArray<Type>(array: Type[]) {
  return array[0];
}

const FirstValueFromStringArray = getFisrtValueFromArray<string>(["1", "2"]);
const FirstValueFromNumberArray = getFisrtValueFromArray<number>([1, 2]);

// Promises
const returPromises = async (): Promise<number> => {
  return 5;
};

// classes

class GenericNumber<T> {
  zeroValue: T;
  sum: (x: T, y: T) => T;
  constructor(zerovalue: T, sum: (x: T, y: T) => T) {
    this.zeroValue = zerovalue;
    this.sum = sum;
  }
}

const myGenericNumber = new GenericNumber<number>(0, (x: number, y: number) => {
  return x + y; 
});
