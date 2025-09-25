import React, { use, useState } from "react";
import ToggleBtn from "./ToggleBtn";
import Container from "./Container";
import Count_Box from "./Count_Box";
import Card from "./Card";
import { GiH2O } from "react-icons/gi";

const Issue_Manage = ({ fetchPromise }) => {
  const [toggleStatus, setToggleStatus] = useState("All");
  const initialData = use(fetchPromise);
  const [data, setData] = useState(initialData);

  const filteredData =
    toggleStatus == "All"
      ? data
      : data.filter((element) => element.status == toggleStatus);
  console.log(filteredData);

  return (
    <div>
      <Count_Box data={data}></Count_Box>

      <ToggleBtn
        toggleStatus={toggleStatus}
        setToggleStatus={setToggleStatus}
      ></ToggleBtn>

      <Container>
        {filteredData.length == 0 ? (
          <div className="flex items-center justify-center min-h-[60vh]">
            <h2 className="font-bold text-center text-3xl">No Data</h2>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 py-10">
            {filteredData.map((issue, indx) => {
              return (
                <Card
                  key={indx}
                  issue={issue}
                  data={data}
                  setData={setData}
                ></Card>
              );
            })}
          </div>
        )}
      </Container>
    </div>
  );
};

export default Issue_Manage;
