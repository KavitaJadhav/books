import React from "react";
import {createRoot} from "react-dom/client";

const Hello = ({name = "React"}) => (
    <div>Hello {name}!</div>
);

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("hello-react-root");
    if (!container) return;
    const root = createRoot(container); // <-- react 18
    root.render(<Hello/>);
});