import React, { useState, useEffect } from 'react';

export default function HooksDemo() {
  // ১. useState: এটি দিয়ে আমরা একটি স্টেট বানাচ্ছি
  // count হলো বর্তমান মান, আর setCount হলো মান পরিবর্তন করার ফাংশন
  const [count, setCount] = useState(0);
  
  // ২. আরেকটি স্টেট: ডাটা লোড করার জন্য
  const [data, setData] = useState("Loading...");

  // ৩. useEffect: এটি সাইড ইফেক্ট হ্যান্ডেল করে
  // এটি তখন রান করে যখন কম্পোনেন্টটি স্ক্রিনে প্রথমবার আসে (Mount হয়)
  useEffect(() => {
    console.log("কম্পোনেন্ট লোড হয়েছে!");
    
    // মনে করো আমরা সার্ভার থেকে ডাটা আনছি (২ সেকেন্ড সময় লাগবে)
    const timer = setTimeout(() => {
      setData("সার্ভার থেকে ডাটা চলে এসেছে! ✅");
    }, 2000);

    // Cleanup Function: যখন কম্পোনেন্ট চলে যাবে, তখন টাইমার বন্ধ করবে
    return () => clearTimeout(timer);
  }, []); // এই খালি ব্র্যাকেট [] মানে হলো এটি শুধু একবার রান করবে

  // ৪. আরেকটি useEffect: যখনই count চেঞ্জ হবে তখনই এটি রান করবে
  useEffect(() => {
    if (count > 0) {
      console.log(`কাউন্ট পরিবর্তন হয়ে ${count} হয়েছে!`);
    }
  }, [count]); // এখানে [count] মানে এটি count এর ওপর নজর রাখছে

  return (
    <div style={{ padding: '20px', textAlign: 'center', fontFamily: 'Arial' }}>
      <h1>React Hooks এর বিস্তারিত ব্যবহার</h1>
      
      <div style={{ background: '#f0f0f0', padding: '15px', borderRadius: '10px' }}>
        <h3>সার্ভার ডাটা: {data}</h3>
      </div>

      <div style={{ marginTop: '20px' }}>
        <p>আপনি বাটনটি {count} বার ক্লিক করেছেন</p>
        <button 
          onClick={() => setCount(prev => prev + 1)}
          style={{ padding: '10px 20px', cursor: 'pointer' }}
        >
          কাউন্ট বাড়ান
        </button>
        <button 
          onClick={() => setCount(0)}
          style={{ marginLeft: '10px', padding: '10px 20px' }}
        >
          রিসেট
        </button>
      </div>
    </div>
  );
}