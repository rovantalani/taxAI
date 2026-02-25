// Main Application Logic for taxAI

const messagesDiv = document.getElementById('messages');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');

let conversationHistory = [];
let isProcessing = false;

// Handle Enter key
userInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && !isProcessing) {
        sendMessage();
    }
});

async function sendMessage() {
    const message = userInput.value.trim();
    if (!message || isProcessing) return;

    // Check if API key is set
    if (CONFIG.OPENAI_API_KEY === 'YOUR_API_KEY_HERE') {
        addMessage(message, 'user');
        userInput.value = '';
        addMessage('⚠️ Please set your OpenAI API key in config.js. Get one at: https://platform.openai.com/api-keys', 'assistant');
        return;
    }

    isProcessing = true;
    sendButton.disabled = true;

    // Add user message
    addMessage(message, 'user');
    conversationHistory.push({ role: 'user', content: message });

    // Clear input
    userInput.value = '';

    // Show typing indicator
    const typingId = addTypingIndicator();

    try {
        // Retrieve relevant context using mock RAG
        const relevantDocs = retrieveRelevantContext(message);

        // Build context string
        let contextString = '';
        if (relevantDocs.length > 0) {
            contextString = '\n\n--- RELEVANT REFERENCE MATERIAL ---\n';
            relevantDocs.forEach((doc, idx) => {
                contextString += `\n[Source ${idx + 1} - ${doc.source}]: ${doc.content}\n`;
            });
            contextString += '\nUse the above reference material when answering if relevant. Always cite the specific § references mentioned.\n---\n';
        }

        // Build messages with context
        const messagesWithContext = [
            { role: 'system', content: SYSTEM_PROMPT },
            ...conversationHistory.slice(0, -1), // Previous messages
            {
                role: 'user',
                content: contextString + conversationHistory[conversationHistory.length - 1].content
            }
        ];

        // Call OpenAI API
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${CONFIG.OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: CONFIG.MODEL,
                messages: messagesWithContext,
                temperature: CONFIG.TEMPERATURE,
                max_tokens: CONFIG.MAX_TOKENS
            })
        });

        // Remove typing indicator
        removeTypingIndicator(typingId);

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error?.message || 'API request failed');
        }

        const data = await response.json();
        const aiResponse = data.choices[0].message.content;

        // Add AI response
        addMessage(aiResponse, 'assistant');
        conversationHistory.push({ role: 'assistant', content: aiResponse });

    } catch (error) {
        removeTypingIndicator(typingId);
        addMessage(`❌ Error: ${error.message}. Please check your API key and internet connection.`, 'assistant');
        console.error('OpenAI API Error:', error);
    }

    isProcessing = false;
    sendButton.disabled = false;
}

function addMessage(text, sender) {
    // Remove welcome message if it exists
    const welcomeMsg = messagesDiv.querySelector('.welcome-message');
    if (welcomeMsg) {
        welcomeMsg.remove();
    }

    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = sender === 'user' ? 'U' : 'AI';

    const content = document.createElement('div');
    content.className = 'message-content';
    content.textContent = text;

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);

    messagesDiv.appendChild(messageDiv);

    // Scroll to bottom
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function addTypingIndicator() {
    const id = 'typing-' + Date.now();
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message assistant';
    messageDiv.id = id;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = 'AI';

    const content = document.createElement('div');
    content.className = 'message-content';
    content.textContent = '●●● Thinking...';

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    messagesDiv.appendChild(messageDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;

    return id;
}

function removeTypingIndicator(id) {
    const indicator = document.getElementById(id);
    if (indicator) {
        indicator.remove();
    }
}