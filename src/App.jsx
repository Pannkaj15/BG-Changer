import { useState } from "react"


function App() {
  const [color, setColor] = useState("olive");

  return (
    <div className="w-full min-h-screen duration-300" style = {{ backgroundColor: color }}>
    <h1 className="w-full min-h-screen text-center text-5xl text-black justify-center items-center flex">Welcome To My World</h1>

    <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
    <div className="flex flex-wrap justify-between gap-10 shadow-lg bg-white p-2 rounded-lg">
    <button className="bg-black text-white px-4 py-2 rounded-lg" onClick={() => setColor("olive")}>reset</button>
    <button className="bg-red-500 text-white px-4 py-2 rounded-lg" onClick={() => setColor("red")}>red</button>
    <button className="bg-green-500 text-white px-4 py-2 rounded-lg" onClick={() => setColor("green")}>green</button>
    <button className="bg-orange-500 text-white px-4 py-2 rounded-lg" onClick={() => setColor("orange")}>orange</button>
    <button className="bg-blue-500 text-white px-4 py-2 rounded-lg" onClick={() => setColor("blue")}>blue</button>
    <button className="bg-purple-500 text-white px-4 py-2 rounded-lg" onClick={() => setColor("purple")}>purple</button>
    <button className="bg-pink-500 text-white px-4 py-2 rounded-lg" onClick={() => setColor("pink")}>pink</button>
    </div> 
    </div>
    
    </div>
  )
}

export default App
