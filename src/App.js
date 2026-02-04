import './index.css';
import { useState } from "react";
import Dashboard from './pages/Dashboard';
import Login from './auth/Login';
import Register from './auth/Register';
import HtmlQuiz from "./pages/HtmlQuiz";
import Result from "./pages/Result";


function App() {
  const [page, setPage] = useState("login");

  return (
    <>
      {page === "login" && <Login setPage={setPage} />}
      {page === "signup" && <Register setPage={setPage} />}
      {page === "dashboard" && <Dashboard setPage={setPage} />}
      {page === "quiz" && <HtmlQuiz setPage={setPage}/>}
       {page === "result" && <Result setPage={setPage} />}
    </>
  );
}

export default App;
