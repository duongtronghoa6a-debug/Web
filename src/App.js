import React, { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "./components/Sidebar";
import SearchBar from "./components/SearchBar";
import UserTable from "./components/UserTable";
import Pagination from "./components/Pagination";
import "./App.css";

function App() {
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(false);

    // Lấy dữ liệu từ API
    useEffect(() => {
        fetchUsers(currentPage);
    }, [currentPage]);

    const fetchUsers = async (page) => {
        setLoading(true);
        try {
            const response = await axios.get(
                `https://reqres.in/api/users?page=${page}`
            );
            setUsers(response.data.data);
            setFilteredUsers(response.data.data);
            setTotalPages(response.data.total_pages);
        } catch (error) {
            console.error("Error fetching users:", error);
        }
        setLoading(false);
    };

    // Xử lý tìm kiếm
    useEffect(() => {
        if (searchTerm === "") {
            setFilteredUsers(users);
        } else {
            const filtered = users.filter(
                (user) =>
                    user.first_name
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()) ||
                    user.last_name
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()) ||
                    user.email.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredUsers(filtered);
        }
    }, [searchTerm, users]);

    const handleSearchChange = (value) => {
        setSearchTerm(value);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
        setSearchTerm(""); // Reset search khi chuyển trang
    };

    return (
        <div className="app">
            <Sidebar />
            <div className="main-content">
                <SearchBar
                    searchTerm={searchTerm}
                    onSearchChange={handleSearchChange}
                />

                {loading ? (
                    <div className="loading">Loading...</div>
                ) : (
                    <>
                        <UserTable users={filteredUsers} />
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={handlePageChange}
                        />
                    </>
                )}

                <footer className="footer">© 2025 Your Company</footer>
            </div>
        </div>
    );
}

export default App;
