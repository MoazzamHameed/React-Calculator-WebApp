import React, { useState } from 'react';
import Button from './Button'; // Import the separate Button component

const Calculator = () => {
  const [data, setData] = useState("");

  const getValue = (event) => {
    setData(data.concat(event.target.value));
  };

  const calculation = () => {
    try {
      setData(eval(data).toString());
    } catch {
      setData("Error");
    }
  };

  const back = () => {
    setData(data.slice(0, -1));
  };

  const clear = () => {
    setData("");
  };

  const buttons = [
    { label: '(', value: '(', onClick: getValue },
    { label: ')', value: ')', onClick: getValue },
    { label: '%', value: '%', onClick: getValue },
    { label: 'AC', value: '', onClick: clear },

    { label: '7', value: '7', onClick: getValue },
    { label: '8', value: '8', onClick: getValue },
    { label: '9', value: '9', onClick: getValue },
    { label: '*', value: '*', onClick: getValue },

    { label: '4', value: '4', onClick: getValue },
    { label: '5', value: '5', onClick: getValue },
    { label: '6', value: '6', onClick: getValue },
    { label: '-', value: '-', onClick: getValue },

    { label: '1', value: '1', onClick: getValue },
    { label: '2', value: '2', onClick: getValue },
    { label: '3', value: '3', onClick: getValue },
    { label: '+', value: '+', onClick: getValue },

    { label: '0', value: '0', onClick: getValue },
    { label: '.', value: '.', onClick: getValue }, // Decimal button
    { label: 'Back', value: '', onClick: back },
    { label: '=', value: '', onClick: calculation },
    { label: '/', value: '/', onClick: getValue },
  ];

  return (
    <>
      <div className='container'>
        <div>
          <input placeholder='0' value={data} readOnly />
        </div>
        <br />
        <div className='buttons'>
          {buttons.map((btn, index) => (
            <Button
              key={index}
              label={btn.label}
              value={btn.value}
              onClick={btn.onClick}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Calculator;