import React from "react";
import { useState } from "react";

function Home() {
    const [count, setCount] = useState(0);

    return (
        <div className="page">
            <div className="welcome">
                <p className="eyebrow">PERSONAL DASHBOARD</p>
                <h1>Welcome to ReactFlow 👋</h1>
                <p>Explore your dashboard and learn React step by step.</p>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <span>📄</span>
                    <h3>3</h3>
                    <p>Application Pages</p>
                </div>

                <div className="stat-card">
                    <span>⚛️</span>
                    <h3>React</h3>
                    <p>Frontend Framework</p>
                </div>

                <div className="stat-card">
                    <span>🚀</span>
                    <h3>Active</h3>
                    <p>Learning Status</p>
                </div>
            </div>

            <div className="counter-card">
                <h2>Interactive Counter</h2>
                <p>Demonstration of React useState Hook</p>

                <h1>{count}</h1>

                <div className="counter-buttons">
                    <button onClick={() => setCount(count - 1)}>
                        Decrease
                    </button>

                    <button onClick={() => setCount(0)}>
                        Reset
                    </button>

                    <button onClick={() => setCount(count + 1)}>
                        Increase
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Home;
