import AccordianItem from "./AccordianItem";

export default function Accordian({ data }) {
  return (
    <>
      {data.map((el, i) => (
        <AccordianItem key={el.title} num={i} title={el.title} text={el.text} />
      ))}
    </>
  );
}
