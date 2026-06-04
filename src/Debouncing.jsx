import React, { useState, useEffect } from "react";

function SearchUsers() {
    const [search, setSearch] = useState("");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (search.trim() === "") {
            setUsers([]);
            setError("");
            return;
        }

        const timer = setTimeout(() => {
            fetchUsers();
        }, 500);

        return () => clearTimeout(timer);
    }, [search]);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                `https://jsonplaceholder.typicode.com/users?name_like=${search}`
            );

            if (!response.ok) {
                throw new Error("Something went wrong");
            }

            const data = await response.json();
            setUsers(data);
        } catch (err) {
            setError(err.message);
            setUsers([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>User Search</h2>

            <input
                type="text"
                placeholder="Search user..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {loading && <p>Loading...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && search && users.length === 0 && (
                <p>No users found</p>
            )}

            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        {user.name} - {user.email}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default SearchUsers;