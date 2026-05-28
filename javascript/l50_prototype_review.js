"use strict"

// 타입을 선언하면 프로토타입이 생성
// 함수형언어 == 프로토타입언어 , 객체지향언어의 특징을 가지고 있다.
//인터프리터언어,스크립트언어  <-> 컴파일 언어

function  User(){
    this.a=10;
} // 생성자함수
class Member{
    a=10;
} //생성자함수 문법슈거

console.log(new User())

console.log(User)
console.log(Member)

console.log(User.prototype)
console.log(Member.prototype)

//객체는 프로토타입을 기반으로 만들고 프로토타입이 부모가된다.
//__proto__
console.log(new User().__proto__ === User.prototype)
//상속받지 않았다면 모든 타입의 부모는  Object
console.log(User.prototype.__proto__)
console.log(User.prototype.__proto__.__proto__)


class A{
    a = 10;
    sayA(){
        console.log("나는A다")
    }
}
class B extends A{
    b=20;
    sayB(){
        console.log("나는 B다")
    }
}
class C extends B{
    c=30;
    sayC(){
        console.log("난 C다.")
    }
}
class D__proto__C{}
let c = new C();
c.sayA();
c.sayB();
c.sayC();

console.log(c.__proto__===C.prototype)
console.log(c.__proto__.__proto__===B.prototype)
console.log(c.__proto__.__proto__.__proto__===A.prototype)
console.log(c.__proto__.__proto__.__proto__.__proto__===Object.prototype)