document.addEventListener('DOMContentLoaded', function () {
    const menuBtn = document.getElementById('menu-btn');
    const sideMenu = document.getElementById('side-menu');
    const overlay = document.getElementById('overlay');
    const userInput = document.getElementById('user-input');
    const chatArea = document.querySelector('.chat-area');

    function openMenu() {
        sideMenu.classList.add('open');
        overlay.classList.add('show');
    }

    function closeMenu() {
        sideMenu.classList.remove('open');
        overlay.classList.remove('show');
    }

    menuBtn.addEventListener('click', function (event) {
        event.stopPropagation();
        openMenu();
    });

    overlay.addEventListener('click', function () {
        closeMenu();
    });

    userInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter' && userInput.value.trim() !== '') {
            const userMessage = userInput.value.trim();
            appendMessage('You', userMessage);
            sendMessageToAI(userMessage);
            userInput.value = '';
        }
    });

    function appendMessage(sender, message) {
        const welcomeMessage = document.querySelector('.welcome-message');
        if (welcomeMessage) {
            welcomeMessage.remove();
        }

        const messageDiv = document.createElement('div');
        messageDiv.classList.add('chat-message');
        messageDiv.innerHTML = `<strong>${sender}:</strong> ${message}`;
        chatArea.appendChild(messageDiv);
        chatArea.scrollTop = chatArea.scrollHeight;
    }

    async function sendMessageToAI(message) {
        try {
            const response = await fetch("http://localhost:5000/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message })
            });

            const data = await response.json();
            appendMessage("Vaishu AI", data.reply);

        } catch (error) {
            console.error("Error:", error);
            appendMessage("Vaishu AI", "Server error! Please check backend.");
        }
    }
});

