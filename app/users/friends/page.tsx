"use client";

import { useState } from "react";

async function MakePostRequest() {
    const res = await fetch(`/api/hello`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: "Suzy" }),
    })

    const data = await res.json();
    return { data };
}

export default function Friends() {
    const [message, setMessage] = useState("");

    const onClick = async () => {
        const { data } = await MakePostRequest();
        setMessage(data.message)
    }
    return <h1>Hey friends, {message}! <button onClick={onClick}>Click Me</button></h1>
}