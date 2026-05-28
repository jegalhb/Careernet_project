//
const a =()=>{
    // this.name = "경민"
    console.log("화살표함수임다")
}
const b =function aa(){
    // this.name = "경민"
    // console.log(this)
    console.log("일반함수임당")
}

a();
b();

console.log(new b())
//console.log(new a()) 화살표 함수는 타입이 될 수 없다.

//화살표 함수는 this를 선언단에서 캡쳐한다! 디스바인딩과 비슷

function Clock(){
    this.name = "smu8"
    this.start=function(){
        let now = new Date();
        console.log(this.name,now);
        //setInterval 글로벌이 실행하기 때문에 콜백함수의 this는 글로벌
        setInterval(function(){
            console.log(this.name,now)

        },1000)
    }
}
let c = new Clock();
c.start();