import React, { useState } from "react";

export function Switch({ defaultChecked = false, onChange, className = "" }) {
  const [checked, setChecked] = useState(defaultChecked);

  const toggle = () => {
    const newValue = !checked;
    setChecked(newValue);
    if (onChange) onChange(newValue);
  };

  return (
    <button
      onClick={toggle}
      type="button"
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 
        ${checked ? "bg-blue-600" : "bg-gray-300"} ${className}`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform duration-200
          ${checked ? "translate-x-6" : "translate-x-1"}`}
      />
    </button>
  );
}
