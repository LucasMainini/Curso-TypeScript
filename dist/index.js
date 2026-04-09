//Tipos Basicos
let age = 5;
const firstName = "felipe";
const isValid = true;
const idk = console.log(age);
//use para lista tmb
let ids = [1, 2, 3, 4];
const booleans = [true, false, true, false];
const names = ["lucas", "felipe"];
// tupla
const person = [1, "Marcia"];
// lista de tuplas
const people = [
    [1, "lucas"],
    [2, "Marcia"],
    [3, "Felipe"],
];
// intersections
const producId = 1; // posso assinalar 1 ou '1' posso ter tanto um quanto outro
// Enum
var Direction;
(function (Direction) {
    Direction[Direction["up"] = 1] = "up";
    Direction[Direction["down"] = 2] = "down";
    Direction["left"] = "esquerda";
})(Direction || (Direction = {}));
const direction = Direction.left;
console.log(Direction);
export {};
//# sourceMappingURL=index.js.map