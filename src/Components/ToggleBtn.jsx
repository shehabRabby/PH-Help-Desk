import React from "react";
import Container from "./Container";

const ToggleBtn = ({ toggleStatus, setToggleStatus }) => {
  const btn = ["All", "Pending", "Submitted", "Reviewed"];

  return (
    <Container>
      <div className="text-center py-10">
        {btn.map((item,index) => {
          return (
            <button key={(index)}
              onClick={() => setToggleStatus(item)}
              className={`
                ${index == 0 && "rounded-l-sm"} 
                ${index == btn.length-1 && "rounded-r-sm"} 
                toggle-btn   
                ${toggleStatus == item && "!bg-purple-600 !text-white"}`}>{item}
            </button>);
        })}
      </div>
    </Container>
  );
};

export default ToggleBtn;
