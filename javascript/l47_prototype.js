function  User(){
this.name = name;
}
// 시제품도 객체 == 생성자가 시제품에 포함됨 , 필드없음
// __proto__상속
console.log(User.prototype);
console.log(User.prototype.__proto__);
//Object.prototype

// console.log(User.prototype.__proto__.proto__);
// Object.prototype.__proto__의 부모는 없다! 최상위


let km = new User("경민");
console.log(km)
//프로토타입을 기반으로 객체를 생성
//user.prototype으로 new User객체 생성

console.log(km.__proto__===User.prototype)
console.log(km.valueOf())
// console.log(km.__proto__.__proto__.valueOf())

//화살표함수는 prototype 이 없다. === 타입이 될 수 없기 떄문
const Member = ()=>{};
console.log(Member.prototype)
// new Member();


// class 생성자함수의 문법적 설탕스
// 생성자함수지만 class인척 하는 문법
// java == 화살표함수를 함수형 언어라고 부름 설탕스
class Animal{
    constructor(name) {
        this.name = name;
    }
    sayHi(){
        console.log(this.name+"안녕")
    }
}
class Dog extends Animal{
sayHi() { // 부모의 함수를 오버라이드
    console.log("고양이 안녕")
}
}
// console.log(dog.prototype)
let d = new Dog("첸");
console.log(d)
d.sayHi();