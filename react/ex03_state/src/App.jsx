import './App.css'
import Counter from "./Counter.jsx";
import StateCounter from "./StateCounter.jsx";
import AB from "./AB.jsx";
import CustomInput from "./CustomInput.jsx";

function App() {
  return (<>
  <h1>State 로 컴포넌트를 재랜더링하자!</h1>
    <CustomInput inputValue={"경민코딩"}/>


    <Counter/>
    <hr/>
    <StateCounter/>
    <AB>
      <Counter/>
    </AB>
  </>)
}

export default App
