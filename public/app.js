let conversationHistory = [];
let userContextSet = false;

document.getElementById('saveSettings').addEventListener('click', () => {
    const age = document.getElementById('age').value || 'not provided';
    const goal = document.getElementById('goal').value || 'general health';
    const diet = document.getElementById('diet-type').value;
    
    const contextStr = `My biological and dietary context: Age is ${age}. My goal/weight target is ${goal}. Dietary restriction: ${diet}. You are NutriGen, a highly intelligent and motivating nutrition AI assistant. You must tailor ALL of your advice strictly to this context. Give actionable, healthy, practical meal suggestions and explanations when asked. Keep answers readable and neatly organized.`;
    
    conversationHistory = [
        { role: "user", parts: [{ text: contextStr }] },
        { role: "model", parts: [{ text: "Understood! I am NutriGen, your AI dietary assistant. I will use your profile to tailor all my advice going forward." }] }
    ];
    
    userContextSet = true;
    addMessage("system", "Profile updated. I will now tailor my advice to your context!");
});

document.getElementById('sendBtn').addEventListener('click', sendMessage);
document.getElementById('userInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

async function sendMessage() {
    const userInput = document.getElementById('userInput');
    const text = userInput.value.trim();
    
    if (!text) return;

    addMessage('user', text);
    userInput.value = '';

    if (!userContextSet && conversationHistory.length === 0) {
        // Fallback default context if user hasn't clicked "Update Context"
        conversationHistory.push({
            role: "user",
            parts: [{ text: "You are NutriGen, a highly intelligent and motivating nutrition AI assistant. Give actionable, healthy advice." }]
        });
        conversationHistory.push({
            role: "model",
            parts: [{ text: "Understood. How can I help you eat better today?" }]
        });
    }

    conversationHistory.push({
        role: "user",
        parts: [{ text: text }]
    });

    const loadingId = addMessage('system', 'Analyzing your request...', true);

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages: conversationHistory })
        });

        const data = await response.json();
        removeMessage(loadingId);

        if (data.error) {
            addMessage('system', `Error: ${data.error}`);
            conversationHistory.pop(); // Remove the failed message query so it isn't stuck
            return;
        }

        const aiText = data.candidates[0].content.parts[0].text;
        addMessage('ai', formatMarkdown(aiText));
        
        conversationHistory.push({
            role: "model",
            parts: [{ text: aiText }]
        });
    } catch (error) {
        removeMessage(loadingId);
        addMessage('system', 'Failed to reach the server. Please check your connection.');
        conversationHistory.pop();
    }
}

let msgCounter = 0;
function addMessage(type, text, isLoading = false) {
    const box = document.getElementById('chatBox');
    const msgDiv = document.createElement('div');
    const id = `msg-${msgCounter++}`;
    msgDiv.id = id;
    msgDiv.className = `message ${type}`;
    if (isLoading) msgDiv.style.opacity = '0.7';

    msgDiv.innerHTML = text;
    box.appendChild(msgDiv);
    box.scrollTop = box.scrollHeight;
    return id;
}

function removeMessage(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
}

function formatMarkdown(text) {
    // Basic Markdown parser for chat display
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/## (.*?)\n/g, '<h3>$1</h3>')
        .replace(/# (.*?)\n/g, '<h2>$1</h2>')
        .replace(/\n\*/g, '<br>•')
        .replace(/\n-/g, '<br>•')
        .replace(/\n/g, '<br>');
}
