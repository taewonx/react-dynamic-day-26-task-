// src/User.jsx
export default function User({ name }) {
    const isSpecial = name === "Leanne Graham";
  
    return (
      <div style={{ color: isSpecial ? "red" : "black"}}>
        {name}
      </div>
    );
  }