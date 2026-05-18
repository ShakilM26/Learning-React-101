// 🌼 রিঅ্যাক্টে ডাটা সবসময় উপর থেকে নিচে (Parent to Child) যায়। কিন্তু কখনো কখনো দুটি চাইল্ড 
// কম্পোনেন্টের একই ডাটা শেয়ার করা প্রয়োজন হয়। তখন সেই ডাটা বা স্টেটকে তাদের
// কমন Parent-এর কাছে নিয়ে যাওয়াই হলো Lifting State Up।

// কারণ Parent দুই child কেই control করতে পারে।

// React এ sibling component একে অপরের সাথে directly data share করে না।
// মানে shared data এর main owner PARENT হবে।

// Shared state → closest common parent এ রাখা হয়
// UI → props দিয়ে নিচে পাঠানো হয়

import React, { useState } from 'react';

// 1. Child component (the one that takes data input)
function NameInput({ onNameChange }) {
  return (
    <div>
      <label>Write your name: </label>
      {/* type something in Input, Parent function will be called */}
      <input 
        type="text" 
        onChange={(e) => onNameChange(e.target.value)} 
        placeholder="Type here..."
      />
    </div>
  );
}

// 2. Another child component (that displays data)
function DisplayName({ userName }) {
  return (
    <div>
      <h2>Assalamu Alaikum, {userName || "Brother"}!</h2>
    </div>
  );
}

// 3. Parent component (the one that holds the "lift" or up state)
export default function Parent() {
  const [name, setName] = useState(""); // This is the state that the two children will share.

  return (
    <div>
      <h2>Lifting State Up</h2>
      
      {/* Sending a function to Child-1 so that it can send data */}
      <NameInput onNameChange={(val) => setName(val)} />
      
      {/* Sending the state to Child-2 to show. */}
      <DisplayName userName={name} />
    </div>
  );
}


// 🌿
// এখানে Parent হলো Parent Function। সে name স্টেটটি নিজের কাছে রেখেছে।

// NameInput যখনই কোনো লেখা পাচ্ছে, সে তার প্যারেন্টকে (App) সেই ডাটা পাঠিয়ে দিচ্ছে 
// onNameChange প্রপসের মাধ্যমে।

// প্যারেন্ট তখন তার স্টেট আপডেট করছে, আর সেই আপডেট হওয়া ডাটা 
// সাথে সাথে DisplayName এর কাছে পৌঁছে যাচ্ছে।