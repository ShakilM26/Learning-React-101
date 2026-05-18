// 🍀 একটি ইনপুট ফিল্ডের ডাটা কন্ট্রোল যদি রিঅ্যাক্ট করে, তবে সেটা Controlled। 
// আর যদি ব্রাউজার নিজে (DOM) করে, তবে সেটা Uncontrolled।

// 🍷 Controlled Component
// এখানে ইনপুটের ভ্যালু রিঅ্যাক্টের state-এ থাকে। ইউজার কিছু টাইপ করলে প্রতিবার স্টেট আপডেট হয়।

import React, {useState} from "react";
function ControlledInput() {
    const [name, setName] = useState('');

    return(
        <input 
            value={name}
            onChange={(e) => setName(e.target.value)}
        />
    );
}

export default ControlledInput;


// ⚡️ ডাটা ভ্যালিডেশন বা ইনস্ট্যান্ট ফিল্টারিং করতে চাইলে এটি সবথেকে সেরা।