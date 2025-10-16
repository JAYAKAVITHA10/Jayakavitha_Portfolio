import React from "react";

export default function Footer() {
  return (
    <footer className="py-8 mt-12">
      <div className="max-w-6xl mx-auto px-6 text-center text-indigo-200">
        © {new Date().getFullYear()} All Rights Reserved
      </div>
    </footer>
  );
}
