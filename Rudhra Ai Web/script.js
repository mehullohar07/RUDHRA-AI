var chatForm = document.getElementById("chatForm");
var messageInput = document.getElementById("messageInput");
var chatMessages = document.getElementById("chatMessages");
var newChatButton = document.getElementById("newChat");
var recentChats = document.getElementById("recentChats");

if (chatForm !== null) {

    // Get Saved Chats
    var chats = JSON.parse(localStorage.getItem("chats")) || [];

    var currentChat = [];


    function showRecentChats() {
        recentChats.innerHTML = "";

        chats.forEach(function (chat, index) {
            var chatBox = document.createElement("div");
            chatBox.className = "recent-chat-box";

            var chatButton = document.createElement("button");
            chatButton.className = "recent-chat";
            chatButton.textContent = chat.title;

            var deleteButton = document.createElement("button");
            deleteButton.className = "delete-chat";
            deleteButton.textContent = "Delete Chat";

            var pressTimer;
            var longPressed = false;

            function showDeleteOption() {
                longPressed = true;
                deleteButton.style.display = "block";
            }

            // Long press on the chat
            chatButton.addEventListener("mousedown", function () {
                longPressed = false;

                pressTimer = setTimeout(showDeleteOption, 600);
            });

            chatButton.addEventListener("mouseup", function () {
                clearTimeout(pressTimer);
            });

            chatButton.addEventListener("mouseleave", function () {
                clearTimeout(pressTimer);
            });

            // Long press on mobile
            chatButton.addEventListener("touchstart", function () {
                longPressed = false;

                pressTimer = setTimeout(showDeleteOption, 600);
            });

            chatButton.addEventListener("touchend", function () {
                clearTimeout(pressTimer);
            });

            // Right-click on desktop
            chatButton.addEventListener("contextmenu", function (event) {
                event.preventDefault();
                showDeleteOption();
            });

            // Open Chat
            chatButton.addEventListener("click", function () {
                if (longPressed) {
                    longPressed = false;
                    return;
                }

                currentChat = chat.messages;
                chatMessages.innerHTML = "";

                currentChat.forEach(function (message) {
                    var messageBox = document.createElement("div");
                    messageBox.className = message.className;
                    messageBox.textContent = message.text;

                    chatMessages.appendChild(messageBox);
                });
                closeMobileMenu();
                closeHistoryPanel();
            });

            // Delete Particular Chat
            deleteButton.addEventListener("click", function () {
                var confirmDelete = confirm("Delete this chat?");

                if (confirmDelete) {
                    if (currentChat === chat.messages) {
                        currentChat = [];
                        chatMessages.innerHTML = "";

                        var welcomeMessage = document.createElement("div");
                        welcomeMessage.className = "ai-message";
                        welcomeMessage.textContent =
                            "Hello! How can I help you today?";

                        chatMessages.appendChild(welcomeMessage);
                    }

                    chats.splice(index, 1);
                    saveChats();
                }
            });

            chatBox.appendChild(chatButton);
            chatBox.appendChild(deleteButton);
            recentChats.appendChild(chatBox);
        });
    }


    // Save Chats
    function saveChats() {

        localStorage.setItem("chats", JSON.stringify(chats));

        showRecentChats();

    }

    // Send Message
    chatForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const message = messageInput.value.trim();
        if (!message) return;

        const userMessage = document.createElement("div");
        userMessage.className = "user-message";
        userMessage.textContent = message;
        chatMessages.appendChild(userMessage);
        currentChat.push({ className: "user-message", text: message });

        messageInput.value = "";

        const aiMessage = document.createElement("div");
        aiMessage.className = "ai-message";
        aiMessage.textContent = "Rudhra is thinking...";
        chatMessages.appendChild(aiMessage);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        let reply;

        try {
            const response = await fetch("http://127.0.0.1:8000/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || "The request failed.");
            }

            reply = data.reply || "Rudhra did not return a reply.";
        } catch (error) {
            reply = "Rudhra se connection nahi ho paya. Backend server check karo.";
        }

        aiMessage.textContent = reply;
        currentChat.push({ className: "ai-message", text: reply });

        const savedChat = chats.find((chat) => chat.messages === currentChat);

        if (!savedChat) {
            chats.unshift({
                title: message.substring(0, 25),
                messages: currentChat
            });
        }

        saveChats();
        chatMessages.scrollTop = chatMessages.scrollHeight;
    });

    // New Chat
    newChatButton.addEventListener("click", function () {

        currentChat = [];

        chatMessages.innerHTML = "";

        var welcomeMessage = document.createElement("div");

        welcomeMessage.className = "ai-message";
        welcomeMessage.textContent =
            "Hello! How can I help you today?";

        chatMessages.appendChild(welcomeMessage);
        closeMobileMenu();
        closeHistoryPanel();

    });

    // Display Saved Chats
    showRecentChats();

    var micButton = document.getElementById("micButton");

    if ("webkitSpeechRecognition" in window) {
        var recognition = new webkitSpeechRecognition();
        recognition.lang = "en-IN";

        micButton.addEventListener("click", function () {
            recognition.start();
        });

        recognition.onresult = function (event) {
            messageInput.value = event.results[0][0].transcript;
        };
    } else {
        micButton.addEventListener("click", function () {
            alert("Voice input is not supported in this browser.");
        });
    }


}
chatMessages.addEventListener("click", function (event) {
    var button = event.target;
    var messageBox = button.closest(".ai-message");

    if (messageBox === null) {
        return;
    }

    var responseText = messageBox.querySelector("span");

    if (responseText === null) {
        return;
    }

    var aiText = responseText.textContent;

    // Copy Response
    if (button.classList.contains("copy-button")) {
        navigator.clipboard.writeText(aiText);
        button.textContent = "Copied!";
    }

    // Share Response
    if (button.classList.contains("share-button")) {
        if (navigator.share) {
            navigator.share({
                title: "AI Response",
                text: aiText
            });
        } else {
            navigator.clipboard.writeText(aiText);
            alert("Response copied. Sharing is not supported.");
        }
    }

    // Feedback
    if (button.classList.contains("feedback-button")) {
        var feedbackButtons = messageBox.querySelectorAll(".feedback-button");

        feedbackButtons.forEach(function (feedbackButton) {
            feedbackButton.classList.remove("liked");
        });

        button.classList.add("liked");
        button.textContent += " Thanks!";
    }

    // Regenerate Response
    if (button.classList.contains("regenerate-button")) {
        button.textContent = "Generating...";
        button.disabled = true;

        responseText.textContent = "Generating a new response...";

        setTimeout(function () {
            var newReply = "Here is a new demo response! Your AI backend will provide real answers after integration.";

            responseText.textContent = newReply;

            // Update saved chat
            if (activeChat !== null) {
                var lastMessage = currentChat[currentChat.length - 1];

                if (lastMessage && lastMessage.className === "ai-message") {
                    lastMessage.text = newReply;
                    activeChat.messages = currentChat;
                    saveChats();
                }
            }

            button.textContent = "Regenerate";
            button.disabled = false;
        }, 1000);
    }
});
// Mobile Menu
function toggleMenu() {
    var menu = document.getElementById("menuOptions");

    if (menu !== null) {
        menu.classList.toggle("show");
    }
}

function closeMobileMenu() {
    var menu = document.getElementById("menuOptions");

    if (menu !== null) {
        menu.classList.remove("show");
    }
}

// New Chat from Mobile Menu
function newChatFromMenu() {
    if (newChatButton !== null) {
        newChatButton.click();
    }

    closeMobileMenu();
    closeHistoryPanel();
}

// Open Chat History
function openHistory() {
    var sidebar = document.querySelector(".chat-sidebar");

    if (sidebar !== null) {
        sidebar.classList.add("mobile-history-open");
    }

    closeMobileMenu();
}

// Close History
function closeHistoryPanel() {
    var sidebar = document.querySelector(".chat-sidebar");

    if (sidebar !== null) {
        sidebar.classList.remove("mobile-history-open");
    }
}

// Close menu when clicking outside
document.addEventListener("click", function (event) {
    var menu = document.querySelector(".mobile-menu");

    if (menu !== null && !menu.contains(event.target)) {
        closeMobileMenu();
    }
});

// Mobile New Chat
function newChatFromMenu() {
    if (newChatButton !== null) {
        newChatButton.click();
    }

    toggleMenu();
    closeHistoryPanel();
}

// Mobile Chat History
function openHistory() {
    var sidebar = document.querySelector(".chat-sidebar");

    if (sidebar !== null) {
        sidebar.classList.add("mobile-history-open");
    }

    toggleMenu();
}

// Close History Panel
function closeHistoryPanel() {
    var sidebar = document.querySelector(".chat-sidebar");

    if (sidebar !== null) {
        sidebar.classList.remove("mobile-history-open");
    }
}