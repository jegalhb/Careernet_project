import { useState } from "react";

function StateCounter() {
    // let cnt = 0;
    const [cnt,setCnt] = useState(0);
    let name="경민";
    // setCnt == 재랜더링하는 함수이다 , cnt값을 바꾸면서 랜더링을 호출!
    const cntHandler = () => {
        // cnt = cnt+1;
        // setCnt(cnt++); // 리엑트에서 권장하지 않음
        //  setCnt(()=>{++cnt}); // 콜벡함수 권장;
        console.log(name)
        name+="코딩"
        console.log(name)
        setCnt((state)=>state + 1); // 콜벡함수 권장;
        setCnt((prev)=>prev + 1); // 콜벡함수 권장;
        setCnt((state)=>state + 1); // 콜벡함수 권장;
        setCnt((prev)=>prev + 1); // 콜벡함수 권장;
        // setCnt((value)=>value + 1); // 콜벡함수 권장;
        // setCnt((value)=>value + 1); // 콜벡함수 권장;
        // setCnt((value)=>value + 1); // 콜벡함수 권장;
        console.log(cnt)
    console.log(cnt)
    // alert(cnt)
    }

    return (<>
    <h2>state로 카운트를 바꾸는 카운터</h2>
        <p>카운트 {cnt}</p>
        <p><button onClick ={cntHandler}>증가</button></p>
    </>);
}
export default StateCounter;