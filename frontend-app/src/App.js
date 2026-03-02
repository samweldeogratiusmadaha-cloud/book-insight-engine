import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setResult("Please select a file first!");
      return;
    }
    
    const formData = new FormData();
    formData.append('file', file);

    try {
      setResult("Analyzing...");
      // This sends the PDF to your live Render backend
      const response = await axios.post('https://book-insight-engine.onrender.com/analyze', formData);
      setResult(JSON.stringify(response.data, null, 2));
    } catch (error) {
      setResult("Error: Could not connect to the bot. Check the backend logs.");
    }
  };

  return (
    <div style={{ padding: '50px', textAlign: 'center', fontFamily: 'Arial' }}>
      <h1>Book Insight Engine</h1>
      <div style={{ margin: '20px' }}>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      </div>
      <button onClick={handleUpload} style={{ padding: '10px 20px', cursor: 'pointer' }}>
        Analyze PDF
      </button>
      <pre style={{ marginTop: '30px', textAlign: 'left', background: '#f4f4f4', padding: '15px' }}>
        {result}
      </pre>
    </div>
  );
}

export default App;