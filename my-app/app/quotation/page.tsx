import React from 'react';
import Navbar from "../UIComponents/navigation/Navbar";
import VerticalNavbar from "../UIComponents/navigation/verticalNavbar";
import FilterBar from "../UIComponents/filterbar";
import QuotationBox from "../UIComponents/quotationbox";
import { SessionProvider } from 'next-auth/react';

const QuotationPage = () => {
  return (
    <>
      <SessionProvider>
              <Navbar/>
       </SessionProvider>
      <VerticalNavbar />
      <FilterBar />
      <QuotationBox/>
      </>
      

  );
};

export default QuotationPage;