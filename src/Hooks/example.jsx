import React, {useState, useEffect} from "react";

export default function HooksDemo(){
  const [count, setCount] = useState(0);

  const [data, setData] = useState('Loading...')

  useEffect(() => {
    console.log('Component Loaded');

    const timer = setTimeout(() => {
      setData('Data has arrived from the server!')
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (count > 0){
      console.log(`Count Changed to ${count}`)
    }
  }, [count])

  return (
    <div>
      <h1>Detailed Usage of Hooks</h1>
      <div>
        <h3>Server Data: {data}</h3>
      </div>
      <div>
        <p>You've clicked {count} times</p>
        <button onClick={() => setCount(prev => prev+1)}>
          Increase Count
        </button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  )
}