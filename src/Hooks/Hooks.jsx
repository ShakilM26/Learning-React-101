import React, {useState, useEffect} from 'react';

export default function HooksDemo(){
    // useState: making State
    // count হলো বর্তমান মান, আর setCount হলো মান পরিবর্তন করার ফাংশন
    const [count, setCount] = useState(0);

    // Another State: For data loading
    const [data, setData] = useState("Loading...")

    // useEffect: এটি সাইড ইফেক্ট হ্যান্ডেল করে
    // এটি তখন রান করে যখন কম্পোনেন্টটি স্ক্রিনে প্রথমবার আসে (Mount হয়)
    useEffect(() => {
        console.log('Component Load');

        // Suppose আমরা সার্ভার থেকে ডাটা আনছি (২ সেকেন্ড সময় লাগবে)
        const timer = setTimeout(() => {
            setData('Data has arrived from the server!')
        }, 2000);

        // Cleanup Function: যখন কম্পোনেন্ট চলে যাবে, তখন টাইমার বন্ধ করবে
        return () => clearTimeout(timer);
    }, []); // [] empty bracket মানে হলো এটি শুধু একবার রান করবে

    // Another useEffect: যখনই count চেঞ্জ হবে তখনই এটি রান করবে
    useEffect(() => {
        if (count > 0) {
            console.log(`Count changed to ${count}!`);
        }
    }, [count]) // [count] মানে এটি count এর ওপর নজর রাখছে

    return (
        <div>
            <h1>Detailed usage of React Hooks</h1>

            <div>
                <h3>Server Data: {data}</h3>
            </div>

            <div>
                <p>You've Clicked {count} times</p>
                <button onClick={() => setCount(prev => prev+1)}>
                    Increase Count
                </button>
                <button onClick={() => setCount(0)}>Reset</button>
            </div>
        </div>
    );
}



// const ... = useState(0);: এখানে 0 হলো শুরুর মান। setCount ব্যবহার করে আমরা যখনই মান বদলাই, 
// রিঅ্যাক্ট নিজে থেকে স্ক্রিন আপডেট করে দেয়।

// useEffect(() => { ... }, []);: এই হুকটি পেজ লোড হওয়ার পর ডাটা আনা বা কোনো সার্ভারের সাথে 
// কানেক্ট হওয়ার জন্য এটিই প্রধান জায়গা। শেষে [] দেওয়ায় এটি বারবার রান করে পারফরম্যান্স নষ্ট করবে না।

// Dependency Array ([count]): যখন আমি চাই একটি নির্দিষ্ট ডাটা পরিবর্তন হলেই কেবল কিছু একটা ঘটবে, 
// তখন সেটা এই অ্যারের ভেতরে দিতে হয়।

// Cleanup: useEffect এর ভেতরে return করা মানে হলো কম্পোনেন্টটি বন্ধ হওয়ার সময় রিঅ্যাক্ট যেন ওই 
// কাজগুলো (যেমন টাইমার বন্ধ করা) ক্লিন করে দেয়।
