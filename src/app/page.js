'use client';  
import dynamic from 'next/dynamic';

const ChatBox = dynamic(() => import('../components/chatBox'), { 
  ssr: false 
});

export default function HomePage() {
  return <ChatBox />;
}