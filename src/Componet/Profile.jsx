// function Profile({ name, ...otherProps }) {
//     return (
//         <div>
//             <h2>{name}</h2>
//             <p>Age: {otherProps.age}</p>
//             <p>City: {otherProps.city}</p>
//         </div>
//     );
// }

// export default Profile;

function Numbers() {
    const numbers = [10, 20, 30, 40];

    const [first, ...remaining] = numbers;

    return (
        <div>
            <h2>First: {first}</h2>
            <h2>Remaining: {remaining.join(", ")}</h2>
        </div>
    );
}

export default Numbers;