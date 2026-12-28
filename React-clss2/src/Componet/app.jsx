import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

function App() {
    // let users = [
    //   { id: crypto.randomUUID(), name: "user1" },
    //   { id: crypto.randomUUID(), name: "user2" },
    //   { id: crypto.randomUUID(), name: "user3" },
    //   { id: crypto.randomUUID(), name: "user4" },
    //   { id: crypto.randomUUID(), name: "user5" },
    // ];

    let userName = [
        { name: "user1" },
        { name: "user2" },
        { name: "user3" },
        { name: "user4" },
        { name: "user5" },
    ];

    const [users, setUsers] = useState(() =>
        userName.map((user) => ({
            ...user,
            id: uuidv4(),
        })),
    );

    let [newUser, setNewUser] = useState({ name: "user6", id: uuidv4() });

    const addNewUser = () => {
        setUsers((prevUsers) => [...prevUsers, newUser]);

        setNewUser({
            name: "user7",
            id: uuidv4(),
        });
    };

    let deleteUser = (id) => {
        setUsers((prevUsers) =>
            prevUsers.filter((user) => user.id !== id)
        );
    }

    return (
        <>
            <div>
                <button onClick={addNewUser}>add list</button>

                <ul>
                    {users.map((user) => {
                        // console.log(user.id);
                        return (
                            <li key={user.id}>
                                {user.name} and id : {user.id}
                                <button onClick={() => deleteUser(user.id)}>delete list</button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </>
    );
}

export default App;