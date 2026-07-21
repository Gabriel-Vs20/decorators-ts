function myDecorator(){
    console.log("Iniciando Decorator");
    
    return function(target: any, propertKey: string, descriptor: PropertyDescriptor){
        console.log(target);
        console.log(propertKey);
        console.log(descriptor);
    }

}

class myClass {
    @myDecorator()
    testing(){
        console.log("Oi")
    }
}
const myObj = new myClass();

myObj.testing();

//MULTIPLOS DECORATORS

function a(){
    return function (target: any, propertKey: string, descriptor:PropertyDescriptor){

    }
}
function b(){
    return function (target: any, propertKey: string, descriptor:PropertyDescriptor){

    }
}
class MutlipleDecorators{
    @a()
    @b()
    testing(){
        console.log ("Testando")
    }
}

const multiple = new MutlipleDecorators();

multiple.testing();


// CLASS DECORATOR
function classDec (constructor: Function){
    console.log (constructor.name);
    if(constructor.name === "User"){
        console.log("Criando usuário")
    }
}

@classDec
class User{
    name

    constructor(name: string){
        this.name = name
    }
}

const user = new User("Gabriel")
console.log (user.name)


// METHOD DECORATOR

function enumerable(value: boolean){
    return function(target: any, propertKey: string, descriptor:PropertyDescriptor){
        descriptor.enumerable = value
    }
}

class Machine{
    name
    constructor(name: string){
        this.name = name
    }
    @enumerable(true)
    showName(){
        console.log(this)
        return `O nome da máquina é ${this.name}`
    }
}

const machine = new Machine("Trator");
console.log (machine.showName())


// ACESSO DECORATOR

class Monster{
    name?;
    age?;

    constructor (name: string, age: number){
        this.name = name;
        this.age = age;
    }
    get showName(){
        return `O nome é: ${this.name}`
    }
    @enumerable(true)
    get showAge(){
        return `A idade é ${this.age}`
    }
}

const newMonster = new Monster("Hulk", 22)

console.log(newMonster)

// PROPERTY DECORATOR

function formatNumber(){
    return function(target: Object, propertKey: string){

        let value: string

        const getter = function(){
            return value
        }
        const setter = function(newVal: string) {
            value = newVal.padStart(5, "0");
        };

        Object.defineProperty(target, propertKey, {set: setter, get: getter});
    };
}

class ID{
    @formatNumber()
    id

    constructor(id: string){
        this.id = id
    }
}

const newItem = new ID('1')
console.log(newItem)

// EXEMPLO REAL COM CLASS DECORATOR
function createDate(created: Function){
    created.prototype.createdAt = new Date();
}

@createDate
class Book{
    id
    date? :Date

    constructor (id:number, date: Date){
        this.id = id
        this.date = date
    }
}
const dateTes = new Date(2026, 6, 21)

const newBook = new Book(1, dateTes);
console.log(newBook)

//EXEMPLO REAL METHOD DECORATOR

function checkIfUserPost(){
    return function(targt: Object, key: string | Symbol, descriptor: PropertyDescriptor){
        const childFunction = descriptor.value;
        descriptor.value = function(...args: any[]){
            if(args[1] == true){
                console.log ("Usuario já postou")
                return null
            }else{
                return childFunction.apply(this, args)
            }
        }
        return descriptor
    
    }
}

class Post{
    alredPost = false
    @checkIfUserPost()
    post(content: string, alredPost: boolean){
        this.alredPost = true
        console.log (`Post do usuário ${content}`)
    }
}

const newPost = new Post();

newPost.post("Teste", true)

// EXEMPLO REAL PROPERTY DECORATOR

function Max(limit: number){
    return function (target: Object, propertyKey: string){
        let value:string
        const getter = function(){
            return value;
        }
        const setter = function(newVal: string){
            if(newVal.length > limit){
                console.log("Erro")
                return null;
                
            }else{
                value = newVal;
            }
        }
        Object.defineProperty(target, propertyKey, {
            get: getter,
            set: setter
        });
    }
}

class Admin{
    @Max(5)
    username

    constructor(username: string){
        this.username = username
    }
}

const userName = new Admin("Gabriel");