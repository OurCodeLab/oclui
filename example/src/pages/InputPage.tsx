import React from "react";
import { Input } from "../components/Input/Input";
import "../components/Input/Input.css";

const InputPage: React.FC = () => (
  <div>
    <h2>Input Component</h2>
    <Input label="Name" placeholder="Enter your name" />
    <Input label="Email" type="email" placeholder="Enter your email" />
    <p>Showcase and documentation for the Input component goes here.</p>
    <pre>{`<Input label="Name" placeholder="Enter your name" />
<Input label="Email" type="email" placeholder="Enter your email" />`}</pre>
  </div>
);

export default InputPage;
