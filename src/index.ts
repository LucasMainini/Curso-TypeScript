//Tipos Basicos
let age: number = 5;
const firstName: string = "felipe";
const isValid: boolean = true;
const idk: any = console.log(age);

//use para lista tmb
let ids: number[] = [1, 2, 3, 4];
const booleans: boolean[] = [true, false, true, false];
const names: string[] = ["lucas", "felipe"];

// tupla
const person: [number, string] = [1, "Marcia"];

// lista de tuplas
const people: [number, string][] = [
  [1, "lucas"],
  [2, "Marcia"],
  [3, "Felipe"],
];

// intersections

const producId: string | number = 1; // posso assinalar 1 ou '1' posso ter tanto um quanto outro

// Enum
enum Direction {
  up = 1,
  down = 2,
  left = "esquerda",
}
const direction = Direction.left;
console.log(Direction);

// Type Assertions (mudar uma vareavel)
const producName: any = "Bone";

// let itemId = producName as string; forma 1
let itemId = <string>producName // forma 2

