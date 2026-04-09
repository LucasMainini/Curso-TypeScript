//type
type Order = {
  productID: string;
  price: number;
};
type User = {
  fisrtName: string;
  age: number;
  email: string;
  password?: string; // SE EU COLOCAR UM PONTO DE ? EU FALO PRO JS ESSE CARA E OPCIONAL
  orders?: Order[];
};

const user: User = {
  fisrtName: "Lucas",
  age: 19,
  email: "luma@gamil.com",
  password: "1212", // fica como opçao colocar ou nao o password pois coloquei o ? no password
  orders: [{ productID: "1", price: 220 }],
};

// uniao

type Author = {
  books: string[];
};

const author: Author & User = {
  age: 22,
  books: ["longsbook, "],
  email: "author@gmail.com",
  fisrtName: "jessica",
};

// interfaces

interface UserInterface {
  readonly firstName: string;
  email: string;
}

const emailUser: UserInterface = {
  email: "lc@gmail.com",
  firstName: "lucas"

} 
