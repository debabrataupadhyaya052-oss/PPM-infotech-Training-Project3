import { Component } from "react";

class Parent extends Component {
    showMessage() {
        return "Welcome to React!";
    }
}

class Child extends Parent {
    render() {
        return (
            <div>
                <h2>{this.showMessage()}</h2>
            </div>
        );
    }
}

export default Child;