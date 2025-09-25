import React, { use, useState } from "react";
import ToggleBtn from "./ToggleBtn";
import Container from "./Container";
import Count_Box from "./Count_Box";
import Card from "./Card";

const Issue_Manage = ({ fetchPromise }) => {
  const [toggleStatus, setToggleStatus] = useState("All");
  const initialData = use(fetchPromise);
  console.log(initialData);

  return (
    <div>
      <Count_Box></Count_Box>

      <ToggleBtn
        toggleStatus={toggleStatus}
        setToggleStatus={setToggleStatus}
      ></ToggleBtn>

      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {initialData.map((issue,indx) => {
            return (
              <Card key={indx} issue={issue}></Card>
            );
          })}
        </div>
      </Container>
    </div>
  );
};

export default Issue_Manage;
