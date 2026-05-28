

globalThis.name = "글로벌"
const user = {
    name : "경민코딩",
    sayHi : function () {
        console.log(this.name+"안녕")
    }
}

user.sayHi()
const sayHi = user.sayHi
sayHi()


//class
class A{
    // 필드, 생성자 , 함수
    // a = 10; b = 20
    constructor(a =0,b =0) { // js개발자는 생성자에서 필드 선언
        this.a = a;
        this.b = b;
    }
    sum(){
        //console.log(this)
        // return this.a + this.b;

    }

}
let obj = new A(111,222);
console.log(obj.a,obj.b);
console.log(obj.sum())

//let newSum = obj.sum
//  newSum();

//js는 함수형 언어 -> 함수가 Type이 될 수 있다.

function USER(){ // 생성자 함수 타입
    this.name = name;
    this.say =function (){
        console.log(this.name+"으에ㅔㅇ")
    }
}
function sum(a,b){ // 일반 함수
    return a+b;
}

let u  = new USER();
let result = sum(10,20);

// u.name="smu8"

let uU = new USER("KOSMO");

console.log(u.name)
console.log(u)
console.log(result)
u.say();

let obj2 = {name:"현빈"}


let newSay = u.say.bind(obj2);
newSay();

//function aa(){} : 실행하는 주체로 this 바인딩
//()=>{} : 선언단에서 this바인딩








