export default function MessageBubble({ message }) {
    const isUser = message.role === 'user';
    return (
        <div className={`message-bubble ${isUser ? 'message-user' : 'message-ai'}`}>
            {message.content}
        </div>
    );
}
