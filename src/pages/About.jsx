import React from "react";
function About() {
    return (
        <div className="page">
            <div className="welcome">
                <p className="eyebrow">ABOUT THE PROJECT</p>
                <h1>About ReactFlow</h1>
                <p>A simple application demonstrating essential React concepts.</p>
            </div>

            <div className="about-card">
                <h2>What is ReactFlow?</h2>
                <p>
                    ReactFlow is a multi-page React application developed
                    to demonstrate components, routing, state management
                    and API integration.
                </p>

                <h2>Technologies Used</h2>

                <div className="tech-list">
                    <span>React.js</span>
                    <span>React Router</span>
                    <span>JavaScript</span>
                    <span>CSS</span>
                    <span>Vite</span>
                </div>

                <h2>React Concepts</h2>
                <ul>
                    <li>Reusable components</li>
                    <li>Props and state</li>
                    <li>useState Hook</li>
                    <li>useEffect Hook</li>
                    <li>Client-side routing</li>
                </ul>
            </div>
        </div>
    );
}

export default About;
