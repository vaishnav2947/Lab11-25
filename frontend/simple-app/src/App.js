import logo from './logo.svg';
import './App.css';
import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Register from "./Register";

function App() {
  return (
    <div>
      <h1>Welcome to the Simple App</h1>
      <Header />
      <main>
        <p>This is the main content area.</p>
      </main>
      <Register />
      <Footer />
    </div>
  );
}

export default App;
