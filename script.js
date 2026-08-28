const API_KEY = "AQ.Ab8RN6LwekPv2yZygV1-qmERG4JcK9U80E1AGpvqzLdgXhQxkw";

async function guiCauHoi() {
    const input = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");
    const cauHoi = input.value.trim();
    
    if (!cauHoi) return;

    chatBox.innerHTML += `<div class="user-msg"><b>Bạn:</b> ${cauHoi}</div>`;
    input.value = "";
    
    const loadingId = "loading-" + Date.now();
    chatBox.innerHTML += `<div class="ai-msg" id="${loadingId}"><i>AI đang suy nghĩ...</i></div>`;
    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contents: [{ parts: [{ text: cauHoi }] }] })
        });

        const data = await response.json();
        const loadingElem = document.getElementById(loadingId);
        
        if (data.candidates && data.candidates[0].content.parts[0].text) {
            const traLoi = data.candidates[0].content.parts[0].text;
            const formattedTraLoi = traLoi.replace(/\n/g, '<br>');
            loadingElem.innerHTML = `<b>AI:</b> ${formattedTraLoi}`;
        } else {
            loadingElem.className = "error-msg";
            loadingElem.innerHTML = `<b>Lỗi:</b> API Key không hợp lệ.`;
        }
    } catch (error) {
        const loadingElem = document.getElementById(loadingId);
        if (loadingElem) {
            loadingElem.className = "error-msg";
            loadingElem.innerHTML = `<b>Lỗi:</b> Không thể kết nối.`;
        }
    }
    chatBox.scrollTop = chatBox.scrollHeight;
}
