import { useState } from "react";
import './Search.css';

export default function ProteinFilter({ onProteinChange }) {
  const [protein, setProtein] = useState("");

  const handleSetProtein = () => {
    onProteinChange(protein);  // ✅ send value to parent Search.jsx
  };

  return (
    <>
    </>
  );    
}
