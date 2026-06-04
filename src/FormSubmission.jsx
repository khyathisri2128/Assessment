import React, { useState } from "react";

export default function UserForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        age: "",
    });

    const [submittedData, setSubmittedData] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmittedData(formData);
    };

    const handleReset = () => {
        setFormData({
            name: "",
            email: "",
            age: "",
        });

        setSubmittedData(null);
    };

    return (
        <div>
            <h2>User Form</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>

                <br />

                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>

                <br />

                <div>
                    <label>Age:</label>
                    <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                    />
                </div>

                <br />

                <button type="submit">Submit</button>
                <button type="button" onClick={handleReset}>
                    Reset
                </button>
            </form>

            <hr />

            {submittedData ? (
                <div>
                    <h3>User Details</h3>
                    <p>
                        <strong>Name:</strong> {submittedData.name}
                    </p>
                    <p>
                        <strong>Email:</strong> {submittedData.email}
                    </p>
                    <p>
                        <strong>Age:</strong> {submittedData.age}
                    </p>
                </div>
            ) : (
                <p>No user data submitted yet</p>
            )}
        </div>
    );
}