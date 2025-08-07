import { useState } from "react";

const Dropdown: React.FC = () => {
  const [message, setMessage] = useState<string>("");

  const arr = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  return (
    <>
      <select
        name="choose-day"
        onChange={(e) => setMessage(arr[e.target.value])}
      >
        <option value="">Choose a day</option>
        <option value="0">Sunday</option>
        <option value="1">Monday</option>
        <option value="2">Tuesday</option>
        <option value="3">Wednesday</option>
        <option value="4">Thursday</option>
        <option value="5">Friday</option>
        <option value="6">Saturday</option>
      </select>

      <div className="mt-4">
        { <p>{message}</p>}
      </div>
    </>
  );
};

export default Dropdown;
