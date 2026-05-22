import React, { useCallback, useState } from 'react';

// এটি একটি চাইল্ড কম্পোনেন্ট
const Button = React.memo(({ onClick, children }) => {
  console.log(`${children} বাটনটি রেন্ডার হচ্ছে!`);
  return <button onClick={onClick}>{children}</button>;
});

export default function Callback() {
  const [count, setCount] = useState(0);
  const [otherState, setOtherState] = useState(false);

  // প্রতিবার App রেন্ডার হলে এই ফাংশনটি নতুন করে তৈরি হচ্ছে
  const increment = useCallback(() => {
    setCount(prev => prev + 1);
  }, []); // একবারই তৈরি হবে

  return (
    <div>
      <h1>Count: {count}</h1>
      {/* আমরা বাটনটি রেন্ডার করছি */}
      <Button onClick={increment}>Increment</Button>
      
      {/* এই বাটনটি ক্লিক করলে increment ফাংশনের কোনো সম্পর্ক নেই */}
      <button onClick={() => setOtherState(!otherState)}>
        Toggle Other State (Toggle)
      </button>
    </div>
  );
}

// const increment = () => {
//    setCount(prev => prev + 1);
//  };
// যখন "Toggle Other State" বাটনে ক্লিক হবে, তখন increment ফাংশনটি নতুন করে তৈরি হবে। 
// ফলে Button কম্পোনেন্টটি (যাকে আমরা React.memo দিয়ে আটকানোর চেষ্টা করেছিলাম) অকারণে আবার রেন্ডার হবে।


// const increment = useCallback(() => {
//    setCount(prev => prev + 1);
//  }, []);
// এখন যদি "Toggle Other State" বাটনে যতবার খুশি ক্লিক করি, increment ফাংশনটি আগেরটিই থেকে যাবে। 
// ফলে Button কম্পোনেন্টটি আর অকারণে রেন্ডার হবে না। অ্যাপের পারফরম্যান্স বেঁচে গেল!