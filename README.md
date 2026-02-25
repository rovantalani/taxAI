# taxAI - AI Tax Advisory Assistant

A custom GPT frontend for taxAI tax advisories with integrated RAG (Retrieval-Augmented Generation) for German tax regulations.

> ⚠️ **Private project** — for personal research, testing, and learning purposes only.

## 📁 Project Structure

```
taxai/
│
├── index.html          # Main HTML file
├── styles.css          # All CSS styling
├── app.js              # Main application logic
├── config.js           # API configuration & system prompt (⚠️ Add your API key here)
└── knowledge-base.js   # Mock RAG data (tax documents)
```

## 🚀 Quick Start

### 1. Download All Files

Save these files in a folder called `taxai`:
- `index.html`
- `styles.css`
- `app.js`
- `config.js`
- `knowledge-base.js`

### 2. Add Your API Key

Open `config.js` and replace:
```javascript
OPENAI_API_KEY: 'YOUR_API_KEY_HERE'
```

With your actual OpenAI API key:
```javascript
OPENAI_API_KEY: 'sk-proj-xxxxxxxxxxxx'
```

Get your API key here: https://platform.openai.com/api-keys

### 3. Open in Browser

**Option A (Simple):**
- Double-click `index.html`
- It will open in your default browser

**Option B (Better - with local server):**
```bash
# If you have Python installed:
cd taxai
python -m http.server 8000

# Then open: http://localhost:8000
```

### 4. Start Chatting!

Try asking:
- "What is VAT reverse charge?"
- "Explain corporate tax rates in Germany"
- "How does input tax deduction work?"
- "What are the tax return deadlines?"

## 📚 Features

### ✅ Implemented
- **OpenAI GPT-4o-mini Integration** - Real AI responses
- **Mock RAG System** - Keyword-based document retrieval
- **German Tax Knowledge Base** - 8 curated tax regulation chunks
- **Citation System** - References specific § codes (UStG, KStG, EStG, AO)
- **Professional UI** - Clean, modern chat interface
- **Conversation History** - AI remembers context
- **Error Handling** - Graceful error messages

### 🎯 Tax Topics Covered
1. VAT Reverse Charge (§ 13b UStG)
2. Corporate Tax Rates (§ 23 KStG)
3. Input Tax Deduction (§ 15 UStG)
4. Transfer Pricing (§ 1 AStG)
5. Depreciation (§ 7 EStG)
6. Tax Return Deadlines (§ 149 AO)
7. EU Intra-Community Supply (§ 4 Nr. 1b, § 6a UStG)
8. Business Expenses (§ 4 Abs. 4 EStG)

## 🔧 Configuration

### `config.js`
- `OPENAI_API_KEY` - Your OpenAI API key
- `MODEL` - AI model (default: gpt-4o-mini)
- `MAX_TOKENS` - Response length (default: 1000)
- `TEMPERATURE` - Creativity (default: 0.7)
- `SYSTEM_PROMPT` - Instructions for the AI

### `knowledge-base.js`
Add more tax documents by following this format:
```javascript
{
    id: 9;
    topic: "Topic name"; 
    keywords: ["keyword1", "keyword2"];
    content: "§ XX: Full regulation text...";
    source: "§ XX Code";
}
```

## 🛡️ Security Notes

⚠️ **Current Implementation:**
- API key is in `config.js` (client-side)
- Suitable for local testing only
- DO NOT deploy publicly with API key exposed

## 🔄 How RAG Works

1. User asks a question
2. System searches `KNOWLEDGE_BASE` for matching keywords
3. Retrieves top 2 relevant documents
4. Injects documents into AI prompt as context
5. AI uses this context to provide accurate answers
6. AI cites specific § references from retrieved documents

**Current Implementation:** Keyword-based (simple, fast)  
**Possible Upgrade:** Vector embeddings + semantic search

## 📝 File Descriptions

| File | Purpose |
|------|---------|
| `index.html` | Main HTML structure, chat interface |
| `styles.css` | All visual styling (colors, layout, animations) |
| `app.js` | Core logic (message handling, API calls, UI updates) |
| `config.js` | Configuration (API key, system prompt, settings) |
| `knowledge-base.js` | Mock RAG data (tax documents, retrieval function) |

## 🐛 Troubleshooting

**API Key Error:**
- Check `config.js` has correct API key
- Verify key starts with `sk-proj-` or `sk-`
- Check OpenAI account has credits

**CORS Error:**
- Use a local server (not file://)
- Run `python -m http.server 8000`

**No Response:**
- Check browser console for errors (F12)
- Verify internet connection
- Check OpenAI API status

## ⚖️ Disclaimer

AI-generated tax advice requires verification by certified tax advisors.  
Not suitable for production use without proper security implementation.

---

**Private research & learning project**  
*Exploring AI integration, RAG concepts, and tax domain knowledge*