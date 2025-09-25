import React from "react";

const Card = ({ issue, data, setData }) => {
  const handleClick = () => {
    const expectedData = data.find((element) => { return element.ticketId == issue.ticketId;});

    if (expectedData.status == "Pending") {
      expectedData.status = "Submitted";
    }else if(expectedData.status == "Submitted"){
      expectedData.status = "Reviewed";
    }

    const restData = data.filter((element) => element.ticketId != issue.ticketId);
    setData([expectedData,...restData])

    };


  return (
    <div
      className="rounded-md cursor-pointer shadow-sm p-8"
      onClick={handleClick}
    >
      <img
        className="h-[80px] rounded-full"
        src={issue.userImg}
        alt={issue.requestedBy}
        title={issue.requestedBy}
      />
      <h2 className="font-semibold">{issue.requestedBy}</h2>
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-bold text-xl">{issue.subject}</h2>
          <h2 className="text-gray-400">{issue.description}</h2>
        </div>
        <span className="flex flex-row">
          <button
            className={`btn px-4 shadow-md ${
              issue.priority == "High"
                ? "text-red-500 bg-red-100"
                : issue.priority == "Medium"
                ? "text-yellow-500 bg-yellow-100"
                : "text-shadow-green-500 bg-green-100"
            }`}
          >
            {issue.priority}
          </button>
          <button
            className={`btn px-4 ml-2 shadow-md ${
              issue.status == "Pending"
                ? "text-red-500 bg-red-100"
                : issue.status == "Submitted"
                ? "text-yellow-500 bg-yellow-100"
                : "text-shadow-green-500 bg-green-100"
            }`}
          >
            {issue.status}
          </button>
        </span>
      </div>
    </div>
  );
};

export default Card;
