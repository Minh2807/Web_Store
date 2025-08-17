import React from "react";
import HeaderComponents from "../HeaderComponents/HeaderComponents";

const DefaultComponents = ({ children }) => {
  return (
    <>
      <HeaderComponents />
      {children}
    </>
  );
};
export default DefaultComponents