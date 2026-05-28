console.log("node 안녕")
var a = 10
{
    var a=10;
}

console.log(a)
// window 브라우저 : 브라우저의 v8이 자바 스크립트를 실행할 때 생성되는 전역객체
// node js 로 script를 실행하면 브라우저 객체가 존재하지 않음.
//console.log(window.a)
