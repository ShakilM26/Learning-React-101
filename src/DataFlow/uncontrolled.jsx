// 🍷 Uncontrolled Component
// এখানে state ব্যবহার করা হয় না। সরাসরি ref ব্যবহার করে প্রয়োজন অনুযায়ী 
// ইনপুট থেকে ডাটা টেনে নেয়া হয়। 

import React, {useRef} from "react";

function UncontrolledInput(){
    const inputRef = useRef('');

    const showValue = () =>{
        alert(inputRef.current.value) // Taking value direct from DOM
    };

    return(
        <div>
            <input ref={inputRef} />
            <button onClick={showValue}>Show</button>
        </div>
    )
}

export default UncontrolledInput;

// ⚡️ খুব সিম্পল ফর্ম বা থার্ড-পার্টি লাইব্রেরি ইন্টিগ্রেট করার সময় ব্যবহার করা যায়।