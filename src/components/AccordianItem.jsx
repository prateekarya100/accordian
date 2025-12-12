import { useState } from "react";

export default function AccordianItem({ num, title, text }) {
  const [isOpen, setIsOpen] = useState(null);
  return (
    <>
      <div
        className={`item ${isOpen === num ? "open" : ""}`}
        onClick={() => setIsOpen((cur) => (cur === num ? null : num))}
      >
        <p className={`number`}>{num < 9 ? `0${num + 1}` : num + 1}</p>
        <p className={`title`}>{title}</p>
        <p className={`icon`}>{isOpen === num ? "-" : "+"}</p>
        <div className={`content-box`}>
          {isOpen === num && <p className="text">{text}</p>}
        </div>
      </div>
    </>
  );
}
