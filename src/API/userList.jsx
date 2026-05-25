import React, { useState, useEffect } from 'react';

function UserList() {
  // State Declaration
  const [users, setUsers] = useState([]);       // ডাটা রাখার জন্য খালি অ্যারে
  const [loading, setLoading] = useState(true); // শুরুতে লোডিং true থাকবে
  const [error, setError] = useState(null);     // কোনো error হলে তা রাখার জন্য

  // ২. API call inside useEffect
  useEffect(() => {
    // ডাটা ফেস করার জন্য একটি async ফাংশন
    const fetchUsers = async () => {
      try {
        setLoading(true); // আবার নিশ্চিত হয়ে নিচ্ছি লোডিং ট্রু আছে
        
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
          throw new Error('There was a problem loading data!');
        }
        
        const data = await response.json();
        
        setUsers(data); // Saving data in state
      } catch (err) {
        setError(err.message); // If error keep it in state
      } finally {
        setLoading(false); // It's done | Loading off
      }
    };

    fetchUsers(); // ফাংশনটি কল করলাম
  }, []); // এই খালি ডিপেন্ডেন্সি অ্যারে ([]) মানে কম্পোনেন্টটি ফার্স্ট টাইম রেন্ডার হলেই শুধু এই কোড চলবে

  // ৩. স্ক্রিনে কী দেখাবে (Conditional Rendering)
  
  // ক) যদি লোড হতে থাকে
  if (loading) {
    return <h3 style={{ textAlign: 'center' }}>ডাটা লোড হচ্ছে, দয়া করে অপেক্ষা করুন...</h3>;
  }

  // খ) যদি কোনো এরর বা ঝামেলা হয়
  if (error) {
    return <h3 style={{ color: 'red', textAlign: 'center' }}>এরর: {error}</h3>;
  }

  // গ) ডাটা সফলভাবে চলে আসলে যা দেখাবে
  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', fontFamily: 'Arial' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>ইউজার লিস্ট ({users.length})</h2>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {users.map((user) => (
          <li 
            key={user.id} 
            style={{ 
              padding: '12px', 
              marginBottom: '8px', 
              backgroundColor: '#f4f4f4', 
              borderRadius: '6px',
              borderLeft: '5px solid #0070f3'
            }}
          >
            <strong>{user.name}</strong> — <small>{user.email}</small>
          </td>
        ))}
      </ul>
    </div>
  );
}

export default UserList;