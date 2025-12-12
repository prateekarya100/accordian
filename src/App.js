import { useState } from "react";
import "./style.css";

import "./components/customStyles.css";
import Accordian from "./components/Accordian";
// import EmployeeForm from "./components/EmployeeForm";

const faqs = [
  {
    title: "What kind of courses do you offer?",
    text: "We provide both live and recorded batches for exams like GATE, SSC JE, and PSU recruitments. You’ll also find foundation courses for programming, aptitude, and interview preparation — all taught by experienced mentors.",
  },
  {
    title: "How long can I access my purchased course?",
    text: "Once you buy a course, it stays active for the full validity period mentioned — usually 6 months, 12 months, or till the upcoming exam cycle. You can watch the recorded lectures anytime during that period.",
  },
  {
    title: "Can I watch the classes on both mobile and laptop?",
    text: "Yes! You can log in using the same account on both your mobile app and web browser. Your progress, notes, and tests will stay synced automatically.",
  },
  {
    title: "Do I get PDFs and notes for each lecture?",
    text: "Yes, every lecture comes with downloadable notes in PDF format. You’ll also get topic-wise question sets, previous year papers, and practice quizzes inside the app.",
  },
  {
    title: "Is there any refund option if I’m not satisfied?",
    text: "We do offer refunds under specific conditions. You can raise a refund request from your course dashboard within the allowed time window mentioned in the refund policy.",
  },
  {
    title: "Will there be tests and doubt-solving sessions?",
    text: "Yes! Each batch includes regular topic-wise tests, full mock exams, and dedicated doubt-solving sessions with mentors to help you strengthen your weak areas.",
  },
  {
    title: "Can I switch to a different batch later?",
    text: "If you wish to move to another batch or language version, you can request a batch transfer. Our support team will guide you through the process based on availability.",
  },
];

export default function App() {
  return (
    <>
      <h3 style={{ textAlign: "center", fontSize: "80px" }}>Accordians</h3>
      <Accordian data={faqs} />

      {/* trying to send data to the backend */}
      {/* <EmployeeForm /> */}
    </>
  );
}

// function Accordian({ data }) {
//   return (
//     <>
//       <h3
//         style={{
//           textAlign: "center",
//           fontSize: "5rem",
//           margin: "0.3em",
//           fontFamily: "cursive",
//         }}
//       >
//         Accordian Information
//       </h3>
//       ;
//       <div className="accordian">
//         {data.map((el, i) => (
//           <AccordianItem
//             key={el.title}
//             num={i}
//             title={el.title}
//             text={el.text}
//           />
//         ))}
//       </div>
//     </>
//   );
// }

// function AccordianItem({ num, title, text }) {
//   const [isOpen, setIsOpen] = useState(null);

//   function handleToggle() {
//     setIsOpen((cur) => (cur === num ? null : num));
//   }

//   return (
//     <>
//       <div
//         className={`item ${isOpen === num ? "open" : ""}`}
//         onClick={handleToggle}
//       >
//         <p className="number">{num < 9 ? `0${num + 1}` : num + 1}</p>
//         <p className="title">{title}</p>
//         <p className="icon">{`${isOpen === num ? "-" : "+"}`}</p>
//         {isOpen === num && (
//           <div className="content-box">
//             <p className="text">{text}</p>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

/**
 * Niranjan Lal
 * Mohan Nagar, Ghaziabad
 */
