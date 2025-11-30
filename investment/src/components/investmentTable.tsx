import { useState } from "react";

const investmentData = [
  { year: 1, investmentValue: 16725, interestYear: 825, totalInterest: 825, investedCapital: 15900 },
  { year: 2, investmentValue: 18545, interestYear: 920, totalInterest: 1745, investedCapital: 16800 },
  { year: 3, investmentValue: 20465, interestYear: 1020, totalInterest: 2765, investedCapital: 17700 },
  { year: 4, investmentValue: 22490, interestYear: 1126, totalInterest: 3890, investedCapital: 18600 },
  { year: 5, investmentValue: 24627, interestYear: 1237, totalInterest: 5127, investedCapital: 19500 },
  { year: 6, investmentValue: 26882, interestYear: 1355, totalInterest: 6482, investedCapital: 20400 },
  { year: 7, investmentValue: 29260, interestYear: 1479, totalInterest: 7960, investedCapital: 21300 },
  { year: 8, investmentValue: 31770, interestYear: 1609, totalInterest: 9570, investedCapital: 22200 },
  { year: 9, investmentValue: 34417, interestYear: 1747, totalInterest: 11317, investedCapital: 23100 },
  { year: 10, investmentValue: 37210, interestYear: 1893, totalInterest: 13210, investedCapital: 24000 },
  { year: 11, investmentValue: 40157, interestYear: 2047, totalInterest: 15257, investedCapital: 24900 },
];

function InvestmentTable({year}) {
  const [data, setData] = useState(investmentData);
  
  function AddData() {
    const newdata = [
  ...data, 
  { 
    year: year, 
    investmentValue: 0, 
    interestYear: 0, 
    totalInterest: 0, 
    investedCapital: 0 
  }
    ];
    setData(newdata)
  }
  
  return (
    <div className="text-white mt-10">
      <button onClick={AddData}>Add </button>
      {/* ✅ Table Titles (Render Only Once) */}
      <div className="grid grid-cols-5 gap-8 font-bold text-green-400 text-lg mb-4 text-center">
        <h1>Year</h1>
        <h1>Investment Value</h1>
        <h1>Interest (Year)</h1>
        <h1>Total Interest</h1>
        <h1>Invested Capital</h1>
      </div>

      {/* ✅ Table Data (Loop Here) */}
      {data.map((val, index) => (
        <div key={index} className="grid grid-cols-5 gap-8 mb-1 text-sm text-center">
          <div className="text-white">{val.year}</div>
          <div>${val.investmentValue}</div>
          <div>${val.interestYear}</div>
          <div>${val.totalInterest}</div>
          <div>${val.investedCapital}</div>
        </div>
      ))}
    </div>
  );
}

export default InvestmentTable;
