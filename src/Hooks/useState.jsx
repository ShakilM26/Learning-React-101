import React, {useState, useEffect} from "react";

export default function HooksDemo() {
    // useState: state বানাচ্ছি
    // count - Present Value | setCount - Function to change values
    const [count, setCount] = useState(0);
    
    // Another state: For data load
    const [data, setData] = useState('Loading...')

    // useEffect: Handles Side Effects
    // Runs when the component first appears on screen (mounted).
    useEffect(() => {
        console.log('Component Loaded!')

        const timer = setTimeout(() => {
            setData('Data has arrived from the Server!!!')
        }, 2000)
        // Cleanup Function: কম্পোনেন্ট চলে যাবে, তখন টাইমার বন্ধ করবে
        return() => clearTimeout(timer);
    }, []) // Empty brackets [] mean it will only run once.

    // Another useEffect: It will run whenever count changes.
    useEffect(() => {
        if (count > 0) {
            console.log(`Count changed to ${count}`)
        }
    }, [count]) // [count] মানে এটি count এর ওপর নজর রাখছে

    return (
        <div>
            <h1>React Hooks Detailed Usage</h1>
            <div>
                <h3>Server Data: {data}</h3>
            </div>

            <div>
                <p>You've clicked {count} times.</p>
                <button onClick={() => setCount(prev => prev+1)}>
                    Increse Count
                </button>

                <button onClick={() => setCount(0)}>Reset</button>
            </div>
        </div>
    );
}