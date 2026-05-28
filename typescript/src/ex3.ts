// 유니언

let id : string | number;
id = 1;
id = "ㅇㅇ"
// id = []

//컴퓨티드벨류 , 열거형 (enum)

type Direct = "top" | "down" | "left" | "right";
// let direct = "top" | "down" | "left" | "right";
function move(dir: Direct) {
    console.log("움직인다!")
}

// console.log(move("top"))
move("down")

type Name = string; // 단일타입변수의 타입을 기본형으로 지정할 수 있다

let name : string;

type UserType = {
    name : string;
}
const U : UserType = {name : "제갈코딩"}
// type : 범용 == 객체 . 기본형 , 열거형
//interface : 객체의 타입지정용으로 생성됨 상속에 유리!
// interface i=string

interface MemberType {
    id : string|number;
}
interface ChildType extends MemberType{
    name:string;
}

interface ChildType{
    age:number;
}
const m : MemberType = {id : 1}
const c : ChildType = {name : "제갈",id :4456,age:26}