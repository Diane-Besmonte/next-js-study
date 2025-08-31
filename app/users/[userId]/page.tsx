import Link from "next/link";
import { notFound } from "next/navigation";

async function fetchUser(id: string) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)

    if (!res.ok) {
        return null;
    }
    const user = await res.json();
    return user;
}

export default async function UserPage({
    params,
}: {
    params: Promise<{userId: string}>;
}) {
    const { userId } = await params;
    const user = await fetchUser(userId)

    if (!user) {
        notFound();
    }
    return (
        <div>
            {" "}
            <h1>User Information: </h1>
            <ul>
                <li>Name: {user.name}</li>
                <li>Username: {user.username}</li>
                <li>Email: {user.Email}</li>
                <li>Website: {user.website}</li>
                <li>Company: {user.company.name}</li>
            </ul>{" "}

            <Link href="/users">Back to Users List</Link>
        </div>
    )
}