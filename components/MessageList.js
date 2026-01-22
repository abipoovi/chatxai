import MessageBubble from './MessageBubble';
import { useEffect, useRef } from 'react';

export default function MessageList({ messages, isLoading }) {
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    return (
        <div className="message-list">
            {messages.length === 0 && (
                <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.3)', marginTop: '20vh' }}>
                    <p>Start a conversation with Ollama Cloud</p>
                </div>
            )}
            {messages.map((msg, idx) => (
                <MessageBubble key={idx} message={msg} />
            ))}
            <div ref={bottomRef} />
        </div>
    );
}
