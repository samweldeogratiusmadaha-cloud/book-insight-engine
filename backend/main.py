import fitz  # PyMuPDF
import nltk
from fastapi import FastAPI, UploadFile, File
from collections import Counter
import plotly.express as px
import pandas as pd
import json
from fastapi.middleware.cors import CORSMiddleware

# Download necessary NLTK data
nltk.download('punkt_tab')
nltk.download('stopwords')
from nltk.corpus import stopwords

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://engines-30io.onrender.com/", "http://localhost:3000"], 
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Book Analysis Bot is running! Go to /docs for the API interface."}

@app.post("/analyze-book")
async def analyze_book(file: UploadFile = File(...)):
    # Read PDF
    content = await file.read()
    doc = fitz.open(stream=content, filetype="pdf")
    text = "".join([page.get_text() for page in doc])
    
    # Process Statistics
    words = [word.lower() for word in text.split() if word.isalpha()]
    stop_words = set(stopwords.words('english'))
    filtered_words = [w for w in words if w not in stop_words]
    word_counts = Counter(filtered_words).most_common(10)
    
    # Generate Chart Data
    df = pd.DataFrame(word_counts, columns=['Word', 'Count'])
    fig = px.bar(df, x='Word', y='Count', title="Top 10 Keywords")
    
    return {
        "filename": file.filename,
        "total_words": len(words),
        "chart_data": json.loads(fig.to_json())
    }