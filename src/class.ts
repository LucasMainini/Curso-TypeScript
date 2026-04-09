interface Iperson {
  id: number;
  fname: string;
  
  sayMyName(): string;
}

class Person implements Iperson {
  id: number;
  fname: string;
  private age: number; // se eu deixo ele privado eu nao acesso ele no whoImI
  constructor(id: number, fname: string, age: number) {
    this.id = id;
    this.fname = fname;
    this.age = age;
  }
  sayMyName(): string {
    return this.fname;
  }
}
// jeito mais facil de fazer, codigo mais resumido

class PersonRefact{
    constructor(
        readonly id: number,
        protected fname: string,
        private age: number,
    ) {}
}





class Employe extends Person{
    constructor(id: number, fname: string, age: number){
        super(id, fname, age)
    }
    whoImI(){
      //  return this.age // o age está privado por isso o erro
    }
}

const person = new Person(1, "felipe", 21);
