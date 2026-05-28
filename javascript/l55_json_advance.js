const obj = {a:"1",b:"2",c:"3"}

obj.self = obj;
console.log(obj)
console.log(obj.self.self,obj.self.self.self.self.self.self.self) // 순환참조

let str = JSON.stringify(obj,["a"],2)
console.log(str)

// str = JSON.stringify(obj) //TypeError: Converting circular structure to JSON

//json 으로 깊은 복제를 하는 tip
class User{
    constructor(name,age) {
        this.name = name;
        this.age = age;
    }
}
let u = new User("경민코딩",32+8)
str = JSON.stringify(u)
console.log(u)
console.log(str)
console.log("=======================================")
let c = new User("자식",2+3);
u.child = c;
console.log(u)
console.log("=======================================")
let newUser ={...u}
u.age = 50;
u.child.age = 10;
console.log(u)
console.log(newUser)
console.log("=======================================")

//객체를 JSON으로 변경 후 다시 객체로 변경
// 함수와 undefined는 제외
let deepUser = JSON.stringify(u)
console.log(deepUser)
deepUser = JSON.parse(deepUser)
console.log(deepUser)
u.age = 20;
u.child.age = 15;
console.log(deepUser)