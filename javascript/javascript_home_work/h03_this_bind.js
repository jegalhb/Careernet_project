var name = "안녕"
console.log(this) // window나옴

console.log("===============")
function show(){ // show
    console.log(this)
}
show() // 일반 지역함수이기에 window
const User = {
    name : "경민",
    sayHi : function(){
        console.log(this.name)
    }
};
User.sayHi(); //경민
console.log("===============================")
const user ={
    name : "경민",
    sayHi : function (){
        console.log("안녕","",this.name)
    }
}
const hi = user.sayHi;
hi(); // 안녕출력 window의 객체의 this name을 찾기 때문에 undefined?
console.log("=============================")

const obj = {
    num : 100,
    inner : {
        num : 200,
        show : function (){
            console.log(this.num)
        }
    }
};
obj.inner.show() // 200

console.log("=========================")

const userer = {
    name : "경민",
    show : function (){
        function inner(){
            console.log(this.name)
        }
        inner.call(this);
    }
};
userer.show() // undefined
const user3= {
    name : "제갈",
    show : function () {
        console.log(this.name);
        const  inner = () => {
            console.log(this.name);
        }
        console.log("=====================")
        inner();
    }
}
console.log("=================================")
user3.show()

function greet(){
    console.log("Hello",this.name)
}
const user4 = {name : "kim"}
greet.call(user4);
let bindFunc = greet.bind(user4);
bindFunc();

function  greet2(name=""){
    console.log("Hello", name)
    return this.name;
}
const user5 = {name : "경민"}
let ming = greet2.bind(user5);
ming();
console.log("=====================")
console.log(greet2 === greet2);
console.log(ming === greet2);
greet2(name="제갈")

const user7 = {
    name : "경민",
    say : ()=>{
        console.log("안녕",this.name)
    }
}
user7.say();
function Person(name){
    this.name = name;
    this.say = ()=>{
        console.log("안녕",this.name)
    }
}
const PER = new Person("제갈")
PER.say();

class Player {
    constructor(name) {
        this.name = name;
    }
    shout = () => {
        console.log("플레이어:", this.name);
    }
}
const pl = new Player("철수");
pl.shout();


console.log("================================================")
// 18번 다시보고 캡처
function User9() {
    this.name = "경민";
    this.greeting=function (){
        console.log("Hello,", this.name);
    }
    this.arrowGreeting = () => {
        console.log("Hello,", this.name);
    }
}

let user9=new User9();

user9.arrowGreeting(); // hello 경민
user9.greeting(); // hello 경민

let greeting=user9.greeting;

greeting(); // 경민  un

let arrowGreeting=user9.arrowGreeting;
arrowGreeting(); // hello 경민


const createFruit = (name) => {
    return {
        getName: () => name,
        setName: (newName) => {
            if (typeof newName === 'string' && newName.length > 0) {
                name = newName;
            }
        }
    };
};

let fruit1 = createFruit("apple");
console.log(fruit1.getName());
let fruit2 = createFruit("banana");
console.log(fruit2.getName());
fruit1.name = 'orange';
console.log(fruit1.getName());

fruit2.setName('kiwi');
console.log(fruit2.getName());
fruit1.setName('');
console.log(fruit1.getName());
//클로저 개념!

const parent = {kind : "base"}
const child = {name : "A"}

child.__proto__ = parent;
console.log(child.kind)


class Animal {
    eat() {
        console.log("먹는다");
    }
}

class Dog extends Animal {
    bark() {
        console.log("멍멍");
    }
}

const d = new Dog();
d.eat();

const base = { ok: true };

const sub1 = Object.create(base);

const sub2 = {};
Object.setPrototypeOf(sub2, base);
sub2.__proto__=base;