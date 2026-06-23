# FINBOT — Financial Document Chatbot

An AI-powered web application that allows users to upload financial documents and interact with them through a chatbot interface.

## Features

- Upload PDF or TXT financial documents (annual reports, balance sheets, financial statements)
- Chat with your document — ask any question and get precise answers
- Auto-formatted responses with markdown rendering
- Quick action buttons for common queries (revenue, profit, risks, summary)
- Animated typing indicator while AI processes your query
- Conversation history maintained throughout the session

## Tech Stack

- **Backend:** Python, Flask
- **Frontend:** HTML, CSS, Vanilla JavaScript
- **AI:** GPT-4o-mini via OpenAI-compatible API
- **PDF Parsing:** PyMuPDF (fitz)

## Project Structure
financial-chatbot/

├── app.py              # Flask backend

├── requirements.txt    # Python dependencies

├── .env                # API credentials (not included)

├── static/

│   ├── index.html      # Frontend UI

│   ├── style.css       # Styling

│   └── script.js       # Frontend logic

## Setup Instructions

1. Clone the repository
```bash
git clone https://github.com/yourusername/financial-chatbot.git
cd financial-chatbot
```

2. Create and activate virtual environment
```bash
python3 -m venv venv
source venv/bin/activate
```

3. Install dependencies
```bash
pip install -r requirements.txt
```

4. Create a `.env` file in the root directory
API_KEY=your_api_key_here

BASE_URL=your_base_url_here

MODEL=gpt-4o-mini

5. Run the application
```bash
python3 app.py
```

6. Open your browser and go to `http://127.0.0.1:5000`

## Usage

1. Upload a financial document (PDF or TXT) using the upload area
2. Wait for the document to be processed
3. Ask questions using the chat input or quick action buttons
4. Get AI-powered insights from your document

## Author

Made with love by Archismita