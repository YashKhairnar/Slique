'use client';
import React from 'react';
import Navbar from "../UIComponents/Navbar";
import VerticalNavbar from "../UIComponents/verticalNavbar";
import FilterBar from "../UIComponents/filterbar";
import QuotationBox from "../UIComponents/quotationbox";

const QuotationPage = () => {
  return (
    <>
      <Navbar />
      <VerticalNavbar />
      <FilterBar />

      <QuotationBox/>
      </>
      

  );
};

export default QuotationPage;