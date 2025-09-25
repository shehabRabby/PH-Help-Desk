import React from "react";
import Container from "./Container";

const Navbar = () => {
  return (
    <div className="py-5  px-2 bg-purple-100">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-2xl font-bold">PH Platform</p>
          <div className="flex flex-col md:flex-row gap-4 items-center cursor-pointer">
            <p>Home</p>
            <p>Faculty</p>
            <p>Students</p>
            <p>Contact</p>
            <button className="btn bg-purple-600 text-white">+ New Assignment</button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Navbar;
