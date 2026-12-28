function Product({price, name, features}) {
    let isdiscounted = price < 3000;
    let styles = {
        backgroundColor: isdiscounted ? "green" : "red",
        color: "white",
        padding: "10px",
        borderRadius: "5px",
        marginBottom: "10px"
    };

    return (
        <div style={styles}>
            <h2>{name}</h2>
            <p>Price: ${price.toFixed(2)}</p>
            <ul>
                {features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                ))}
            </ul>
        </div>
    );
}

export default Product;
