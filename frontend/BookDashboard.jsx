import React, { useState } from 'react';
import axios from 'axios';
import Plot from 'react-plotly.js';

export default function BookDashboard() {
  const [chartData, setChartData] = useState(null);

  const handleUpload = async (event) => {
    const file = event.target.files[0];
    const formData = new FormData();
    formData.append('file', file);

    // Call your FastAPI backend
    const response = await axios.post('http://127.0.0.1:8000/analyze-book', formData);
    
    // Parse the JSON data sent from Python
    const parsedChart = JSON.parse(response.data.chart_data);
    setChartData(parsedChart);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Book Insight Engine</h1>
      <input type="file" onChange={handleUpload} />
      
      {chartData && (
        <Plot
          data={chartData.data}
          layout={chartData.layout}
          style={{ width: "100%", height: "400px" }}
        />
      )}
    </div>
  );
}