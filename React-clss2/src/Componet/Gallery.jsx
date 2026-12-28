function Gallery() {
    let styles = {
        backgroundColor: "lightblue",
        color: "black",
        gap: "30px",
    };

    return (
        <div style={styles}>
            <h1>Gallery</h1>

            <img src="./Gallery/img1.webp" alt="Image 1" />
            <img src="./Gallery/img2.webp" alt="Image 2" />
            <img src="./Gallery/img3.webp" alt="Image 3" />
        </div>
    );
}

export default Gallery;