import React from "react";
import Container from "./Container";

const Count_Box = () => {
  return (
    <div>
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center gap-10 py-10">
          <div className="bg-purple-300 p-10 w-full  text-black text-center">
            <h1 className="text-2xl fonti-bold">Pending</h1>
            <span className="text-3xl font-bold">0</span>
          </div>
          <div className=" bg-green-400 p-10  w-full text-black text-center">
            <h1 className="text-2xl fonti-bold">Pending</h1>
            <span className="text-3xl font-bold">0</span>
          </div>
          <div className="bg-cyan-300 p-10  w-full text-black text-center">
            <h1 className="text-2xl fonti-bold">Pending</h1>
            <span className="text-3xl font-bold">0</span>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Count_Box;
