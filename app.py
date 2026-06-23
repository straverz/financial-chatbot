import os
from flask import Flask, request, send_from_directory, jsonify 
from dotenv import load_dotenv
from openai import OpenAI
import fitz

load_dotenv()

app=Flask(__name__)

client= OpenAI(
    api_key=os.getenv("API_KEY"),
    base_url=os.getenv("BASE_URL")    
)

MODEL=os.getenv("MODEL")

document_text= ""
chat_history =[]




@app.route("/")
def index():
    return send_from_directory("static","index.html")




@app.route("/upload", methods=["POST"])
def upload():
    global document_text, chat_history

    file=request.files.get("file")
    if not file:
        return jsonify({"error":"No file uploaded"}),400

    filename=file.filename 

    if filename.endswith(".pdf"):
        pdf_bytes=file.read()
        pdf=fitz.open(stream=pdf_bytes, filetype="pdf")
        text=""
        for page in pdf:
            text+= page.get_text()
        document_text = text

    elif filename.endswith(".txt"):
        document_text=file.read().decode("utf-8")

    else:
        return jsnoify({"error":"Only PDF or TXT files are supported. Please try again."}), 400

    chat_history=[]

    return jsonify({"message":f"{filename} uploaded and processed succesfully."})




@app.route("/chat", methods=["POST"])
def chat():
    global chat_history

    if not document_text:
        return jsonify({"message":"No document uploaded yet."}), 400
    
    data = request.get_json()
    user_message = data.get("message")

    if not user_message:
        return jsonify({"error":"No message provided."}) , 400

    chat_history.append({"role":"user", "content": user_message})

    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {
                "role":"system",
                "content":f"You are a financial document analyst. The user has uploaded a financial document.Here is the full content:\n\n{document_text}\n\n.Answer all questions based only on this document. Be precise, cite specific numbers and figures where relevant, and keep answers clear and concise."
            },
            *chat_history
        ] )

    reply = response.choices[0].message.content

    chat_history.append({"role":"assistant","content":reply})



    return jsonify({"reply":reply})


if __name__ == "__main__":
    app.run(debug=True)


    

