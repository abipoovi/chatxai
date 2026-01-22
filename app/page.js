import ChatInterface from '@/components/ChatInterface';

export default function Home() {
    return (
        <main className="container">
            <header style={{ padding: '30px 0 20px', borderBottom: '1px solid var(--glass-border)', marginBottom: '10px' }}>
                <h1 style={{ fontSize: '1.8rem', fontWeight: 700, letterSpacing: '-0.02em', background: 'linear-gradient(to right, #fff, #aaa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Ollama Cloud
                </h1>
            </header>
            <ChatInterface />
        </main>
    );
}
