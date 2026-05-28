import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ListGroup from "./ListGroup.jsx";
import Card from "./Card.jsx";

function App() {
    const fruits=["사과","딸기","바나나","수박"]
    const newFruits=fruits.map((f)=>{return f+f})
    console.log(newFruits)
    return (
        <>
            <h1>안녕 vite react</h1>
            <ul>
                {fruits.map((f,i)=>
                    <ListGroup key={i} title={f}/>
                )}
                {/*<ListGroup title={"사과"}/>*/}
                {/*<ListGroup title={"딸기"}/>*/}
                {/*<ListGroup title={20}/>*/}
                {/*<ListGroup title={20/2}/>*/}
            </ul>


            <hr/>
            <Card name={"태현코딩"} age={27}>
                <p>자식요소 추가 props.children</p>
            </Card>
            <hr/>
            <Card name={"리액트수업"} age={10}/>
            <hr/>
            <Card name={"태현"} age={20}></Card>
        </>
    )
}

export default App
