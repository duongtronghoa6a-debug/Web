import React from "react";
import "./UserTable.css";

const UserTable = ({ users }) => {
    return (
        <table className="user-table">
            <thead>
                <tr>
                    <th>#</th>
                    <th>First</th>
                    <th>Last</th>
                    <th>Email</th>
                    <th>Avatar</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.first_name}</td>
                        <td>{user.last_name}</td>
                        <td>{user.email}</td>
                        <td>
                            <img
                                src={user.avatar}
                                alt={`${user.first_name} ${user.last_name}`}
                                className="avatar"
                            />
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default UserTable;
