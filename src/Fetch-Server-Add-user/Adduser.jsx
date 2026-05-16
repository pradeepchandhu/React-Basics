import React, { useState, useEffect } from "react";

export default function Adduser() {
    const [users, setUsers] = useState([])
    const [name, setName] = useState([])
    const [age, setAge] = useState([])

    useEffect(() => {
        fetch("http://localhost:3001/users")
            .then(res => res.json())
            .then(data => setUsers(data))
    }, [])
    return (
        <>
            <button
                type="button"
                className="btn btn-primary"
                data-bs-toggle="modal"
                data-bs-target="#exampleModal"
            >
                Add User
            </button>
            <div className="container">
            <div className="row">
                {users.map((user) => (
                    <div className="col-2" key={user.id}>
                        <div className="card p-3">
                            <h2>{user.name}</h2>
                            <p>Age:{user.age}</p>
                        </div>
                    </div>
                )
                    
                )}
            </div>
            </div>

        </>
    )

}