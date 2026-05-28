import { useState } from 'react'
import './App.css'

function App() {
  //js 기본형 : number, string, boolean, null, undefined, symbol
  //js 자료형 : [] , Object
  let [count, setCount] = useState(0)
  const countHandler = () => {
    // setCount(count++) // state는 재랜더링될 때 바뀐값이 전달됨

    // state는 재랜더링될 때 바뀐값이 전달됨
    // setCount(count+1)
    // setCount(count+1)

    setCount((prev)=>prev+1)
    setCount((prev)=>prev+1)
    setCount((prev)=>prev+1)
  };

  // const users = ["철수","영희","길동","경민"]

  const [users,setUsers]=useState(["철수","영희","길동","경민"])
  const deluser  = (event,index)=>{
    console.log(index,"번삭제")
    // state 잘못된 방법 : 객체나 배열을 새롭게 만들지 않고, 변경하여 전달 ***
    // Array.splice : 배열을 바로 수정
    // Array.slice : 기존의 배열에서 바뀐 새로운 배열을 반환
    // users.splice(index,1)
    // setUsers(users);
    setUsers((prevUsers)=>{
      // prevUsers.splice(index,1)
      // return prevUsers
      // const newUsers =prevUsers.slice(index+1)
      // const newUsers = [...prevUsers]// 객체복사
      // newUsers.splice(index,1)
      // return newUsers;
    })

  }

  // state 는 재렌더링 될 때 바뀐값이 전달됨, 대입연산자 사용금지
  return (<>
      <h1>state 사용시 주의할 점</h1>
      <ul>
        {users.map((u,i)=>
            <li key={i}>
          {u}
          {/*<button onClick={deluser}>삭제</button>*/}
          <button onClick={(e)=>{deluser(e,i)}}>삭제</button>
        </li>)}
      </ul>

      <hr/>
      <p>카운트 : {count}</p>
  {/*<button onClick={}>카운트 증가</button>*/}
  <button onClick={countHandler}>카운트 증가</button>

  </>)
}

export default App
