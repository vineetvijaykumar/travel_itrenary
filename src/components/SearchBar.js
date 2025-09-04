import React from "react";


export default function SearchBar({onChange}) {
  return (
    <div className="w-full flex justify-center mt-6">
      <input
        type="text"
        placeholder="Search destinations..."
        onChange = {onChange}
        className="w-1/2 p-3 rounded-2xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
  );
}