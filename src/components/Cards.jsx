export default function Cards({ setPage }) {

  const tests = ["HTML","CSS","JavaScript","React","Node.js","MongoDB"];

  return(
    <div className="cards">
      {tests.map((item) => (
        <div
  key={item}
  className="card"
  onClick={() => item === "HTML" && setPage("quiz")}
>
  {item}
</div>

      ))}
    </div>
  );
}
