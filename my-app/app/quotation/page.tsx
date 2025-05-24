import React from 'react';
import Quotationbox from '../UIComponents/quotationbox';


const QuotationPage = () => {
  return (
    <div className='mt-8'>
      <div className='flex justify-center items-center h-20'>
        <h1 className='text-3xl font-bold'>Create a new Job </h1>
      </div>
      <Quotationbox/>
    </div>
      

  );
};

export default QuotationPage;