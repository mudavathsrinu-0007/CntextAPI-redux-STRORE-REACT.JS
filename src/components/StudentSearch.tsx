
import { useRef } from "react";

function StudentSearch() {

  const inputRef = useRef<HTMLInputElement>(null);

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  return (
    <div>
      <h2>Student Search</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Enter Student ID"
      />

      <button onClick={handleFocus}>
        Search Student
      </button>
    </div>
  );
}

export default StudentSearch;
