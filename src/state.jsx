// স্টেট হলো একটি কম্পোনেন্টের নিজস্ব মেমোরি। কম্পোনেন্টের ভেতর কোনো ডাটা যদি 
// সময়ের সাথে সাথে পরিবর্তিত হয় (যেমন: কাউন্টার বাড়ানো, ইনপুট বক্সে লেখা), 
// তবে সেটাকে স্টেটে রাখতে হয়। যখনই স্টেট পরিবর্তন হয়, রিঅ্যাক্ট অটোমেটিক ওই 
// কম্পোনেন্টটিকে নতুন করে রেন্ডার (Screen Update) করে।

import React, { useState } from 'react';

function Counter() {
    // state declare
  // count হলো ডাটা, setCount হলো পরিবর্তনের ফাংশন
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You Clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click</button>
    </div>
  );
}

export default Counter;

// এখানে count হলো একটি স্টেট। বাটন ক্লিক করলে setCount ফাংশনটি কল হচ্ছে 
// এবং count এর মান ১ বাড়ছে। রিঅ্যাক্ট দেখছে স্টেট বদলেছে, তাই সে সাথে সাথে স্ক্রিনে নতুন সংখ্যাটা দেখাচ্ছে।