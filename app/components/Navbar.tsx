"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
    const [page, setPage] = useState("home");

    return (
        <div style={{ padding: "1px" }}>

            <nav style={{
                padding: "2px", 
                marginBottom: "20px",
                border: "1px solid white",
                backgroundColor: "#7365B8",
                display: "flex",
                gap: "20px"
            }}>
                <Link href="/" style={{ marginRight: "15px" }}>Home</Link>
                <Link href="/form" style={{ marginRight: "15px" }}>Welcome</Link>
                <Link href="/counter" style={{ marginRight: "15px" }}>Counter</Link>
            </nav>
    </div>
    );
}