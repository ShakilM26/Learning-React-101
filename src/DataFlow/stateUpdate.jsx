// রিঅ্যাক্টে স্টেট আপডেট করার সময় সরাসরি state = newValue লেখা নিষিদ্ধ। 
// এজন্য setState বা useState-এর আপডেট ফাংশনটি ব্যবহার করতে হবে।

// 🍷 Normal Update
// setCount(count + 1);


// 🍷 আগের স্টেটের ওপর ভিত্তি করে আপডেট
// যদি নতুন ভ্যালু পুরনো ভ্যালুর ওপর নির্ভর করে, তবে একটি ফাংশন পাস করা সবথেকে নিরাপদ। 
// এতে ডাটা মিস হওয়ার ভয় থাকে না।
// setCount(prevCount => prevCount + 1);


// 🍷 Object/Array আপডেট (Magic of Spread Operator)
// রিঅ্যাক্টে স্টেট ইমিউটেবল (অপরিবর্তনীয়)। তাই সরাসরি পুশ না করে কপি করে আপডেট করতে হয়।
// const [user, setUser] = useState({ name: "Samia", age: 24 });

// setUser({ ...user, name: "Sejuti" }); // Updating name, Just name will be change and all are same


import React, {useState} from 'react';
export default function StateUpdateApp(){
    // Normal Variable State
    const [count, setCount] = useState(0);

    // Object State
    const [user, setUser] = useState({name: 'Samia', age: 25});

    // Array State
    const [items, setItems] = useState(["JavaScript", "React"]);

    // Counter Update
    const handleCount = () => {
        setCount(prevCount => prevCount + 1);
    };

    // Object Update
    const updateUserName = () => {
        setUser({...user, name: "Samie Binte Belal"});
    };

    // New item add in Array
    const addItem = () =>{
        const newItem = "Node.js";
        setItems([...items, newItem]);
    }


    return(
        <div style={{padding: '20px', fontFamily: 'Arial'}}>
            <h2>1. Counter: {count}</h2>
            <button onClick={handleCount}>Increase Numbers</button>
            <hr />

            <h2>2. Users Name: {user.name} (User Age: {user.age})</h2>
            <button onClick={updateUserName}>Name Change</button>
            <hr />

            <h2>3. Skill List:</h2>
            <ul>
                {items.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
            <button onClick={addItem}>Add New Skill</button>
        </div>
    )
}

// 🌿
// ১. Mutation এড়ানো: কখনো user.name = "Zaman" এভাবে লেখা যাবে না। 
// রিঅ্যাক্ট বুঝতে পারবে না যে ডাটা বদলেছে। সবসময় setUser ব্যবহার করা উচিত।

// ২. Spread Operator (...): যখনই অবজেক্ট বা অ্যারে আপডেট করা হবে, 
// আগের ডাটাগুলো ... দিয়ে কপি করে নেওয়া বাধ্যতামূলক। নাহলে আগের সব ডাটা মুছে যাবে!

// ৩. Functional Update: যখন দেখা যাবে যে setCount(count + 1) কাজ করছে না 
// (কখনো কখনো মাল্টিপল আপডেটে সমস্যা হয়), 
// তখন সবসময় setCount(prev => prev + 1) রুলসটা কাজ করবে।