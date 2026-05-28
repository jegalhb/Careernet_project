"use strict"
// this binding

// this 캡쳐 : 함수가 있는 위치의 타입이

class User {
    name = "경민" // 필드
    age = 40;
    constructor(name,age) { // this는 필드접근자~ == this 는 객체 자신
        this.name = name;
        this.age = age;
        // console.log(this)
    }
    sayHi(){
        console.log(this)
    }
    hi=()=>{
        console.log(this)
    }
}

let u = new User("제갈",27);
u.sayHi();
// u.hi();
let newsayHi = u.sayHi;
newsayHi();


const helloFn = function (){
    console.log(this)
}
// User > Object > Object.prototype
const member = {
    id : 1234,
    hello : helloFn
}
member.hello(); // 멤버가 실행하니 맴버 this
helloFn();

u.hi()
let newHI = u.hi;
newHI();