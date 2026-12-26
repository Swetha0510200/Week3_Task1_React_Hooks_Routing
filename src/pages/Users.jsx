import React from "react";
import { useEffect, useState } from "react";

function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchUsers() {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch users.");
                }

                const data = await response.json();
                setUsers(data);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchUsers();
    }, []);

    return (
        <div className="page">
            <div className="welcome">
                <p className="eyebrow">USER DIRECTORY</p>
                <h1>Our Users</h1>
                <p>User information retrieved from a public API.</p>
            </div>

            {loading && <p className="status">Loading users...</p>}

            {error && <p className="error">{error}</p>}

            {!loading && !error && (
                <div className="users-grid">
                    {users.map((user) => (
                        <div className="user-card" key={user.id}>
                            <div className="user-avatar">
                                {user.name.charAt(0)}
                            </div>

                            <h3>{user.name}</h3>
                            <p>✉️ {user.email}</p>
                            <p>🏢 {user.company.name}</p>
                            <p>📍 {user.address.city}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Users;
