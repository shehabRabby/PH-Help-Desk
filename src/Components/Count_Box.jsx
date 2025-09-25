import React from "react";
import Container from "./Container";

const Count_Box = ({data}) => {
  
  const pendingData = data.filter((element) => element.status == "Pending");
  const SubmittedData = data.filter((element) => element.status == "Submitted");
  const reviewData = data.filter((element) => element.status == "Reviewed");
  console.log({pendingData,SubmittedData,reviewData})

  return (
    <div>
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center gap-10 py-10">
          <div className="bg-purple-300 p-10 w-full  text-white text-center">
            <h1 className="text-2xl font-bold">Pending</h1>
            <span className="text-3xl font-semibold">{pendingData.length}</span>
          </div>
          <div className=" bg-green-400 p-10  w-full text-white text-center">
            <h1 className="text-2xl font-bold">Submitted</h1>
            <span className="text-3xl font-semibold">{SubmittedData.length}</span>
          </div>
          <div className="bg-cyan-300 p-10  w-full text-white text-center">
            <h1 className="text-2xl font-bold">Reviewed</h1>
            <span className="text-3xl font-semibold">{reviewData.length}</span>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Count_Box;
