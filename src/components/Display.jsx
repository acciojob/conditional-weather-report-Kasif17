import React from 'react'

const Display = ({temperature, conditions}) => {

    const tempColor = temperature > 20 ? "red" : "blue"
  return (
    <div>
         <p>
        Temperature:{" "}
        <span style={{ color: tempColor }}>
          {temperature}
        </span>
      </p>

      <p>Conditions: {conditions}</p>
    </div>
  )
}

export default Display
