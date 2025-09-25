import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import Issue_Manage from "./Components/Issue_Manage";
import { Suspense } from "react";

const fetchIssue = async () => {
  const result = await fetch("/data.json");
  return result.json();
};

function App() {
  const fetchPromise = fetchIssue();
  return (
    <>
      <Navbar></Navbar>
      
      <Suspense fallback={"Loading......."}>
        <Issue_Manage fetchPromise={fetchPromise}></Issue_Manage>
      </Suspense>

      <Footer></Footer>
    </>
  );
}

export default App;
