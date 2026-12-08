
var chatForm = document.getElementById("chatForm");
var messageInput = document.getElementById("messageInput");
var chatMessages = document.getElementById("chatMessages");
var newChatButton = document.getElementById("newChat");
var recentChats = document.getElementById("recentChats");

// Replace this placeholder with your Render service URL.
var RUDHRA_CHAT_API = "https://rudhra-ai.onrender.com/api/chat";

if (chatForm !== null) {

    // Get Saved Chats
    var chats = JSON.parse(localStorage.getItem("chats")) || [];

    var currentChat = [];
    var activeChat = null;

    async function getRudhraReply(message) {
        var response = await fetch(RUDHRA_CHAT_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: message })
        });

        var data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "The request failed.");
        }

        return data.reply || "Rudhra did not return a reply.";
    }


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
                activeChat = chat;
                chatMessages.innerHTML = "";

                currentChat.forEach(function (message) {
                    var messageBox = document.createElement("div");
                    messageBox.className = message.className;
                    if (message.className === "ai-message") {

                        messageBox.innerHTML = DOMPurify.sanitize(
                            marked.parse(message.text)
                        );

                    } else {

                        messageBox.textContent = message.text;

                    }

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
                        activeChat = null;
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
    chatForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var message = messageInput.value.trim();

        if (message === "") {
            return;
        }

        // Show User Message
        var userMessage = document.createElement("div");

        userMessage.className = "user-message";
        userMessage.textContent = message;

        chatMessages.appendChild(userMessage);

        currentChat.push({
            className: "user-message",
            text: message
        });

        if (activeChat === null) {
            activeChat = {
                title: message.substring(0, 25),
                messages: currentChat
            };
            chats.unshift(activeChat);
        }


        var typingMessage = document.createElement("div");
        typingMessage.className = "ai-message";

        var responseText = document.createElement("span");
        typingMessage.appendChild(responseText);

        chatMessages.appendChild(typingMessage);

        messageInput.value = "";
        chatMessages.scrollTop = chatMessages.scrollHeight;

        getRudhraReply(message).then(function (aiReply) {
            // Remove old typing text and buttons
            typingMessage.innerHTML = "";

            // Show Final AI Response

            var responseText = document.createElement("div");

            responseText.className = "ai-response-text";

            responseText.innerHTML = DOMPurify.sanitize(
                marked.parse(aiReply)
            );

            typingMessage.appendChild(responseText);

            // Create Action Buttons
            var actionButtons = document.createElement("div");
            actionButtons.className = "ai-actions";

            actionButtons.innerHTML =
                '<button class="copy-button">Copy</button>' +
                '<button class="share-button">Share</button>' +
                '<button class="feedback-button">👍</button>' +
                '<button class="feedback-button">👎</button>' +
                '<button class="regenerate-button">Regenerate</button>';

            typingMessage.appendChild(actionButtons);

            currentChat.push({
                className: "ai-message",
                text: aiReply
            });

            activeChat.messages = currentChat;
            saveChats();

            chatMessages.scrollTop = chatMessages.scrollHeight;
        }).catch(function () {
            typingMessage.textContent = "Rudhra se connection nahi ho paaya. Backend URL ya CORS setting check karo.";
        });

        saveChats();

        messageInput.value = "";

        chatMessages.scrollTop = chatMessages.scrollHeight;

    });

    // New Chat
    newChatButton.addEventListener("click", function () {

        currentChat = [];
        activeChat = null;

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

    var responseText = messageBox.querySelector(".ai-response-text");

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

        var lastUserMessage = currentChat.slice().reverse().find(function (message) {
            return message.className === "user-message";
        });

        if (!lastUserMessage) {
            button.textContent = "Regenerate";
            button.disabled = false;
            return;
        }

        getRudhraReply(lastUserMessage.text).then(function (newReply) {
            responseText.innerHTML = DOMPurify.sanitize(marked.parse(newReply));

            var lastAiMessage = currentChat.slice().reverse().find(function (message) {
                return message.className === "ai-message";
            });

            if (lastAiMessage) {
                lastAiMessage.text = newReply;
                if (activeChat !== null) {
                    activeChat.messages = currentChat;
                }
                saveChats();
            }
        }).catch(function () {
            responseText.textContent = "Rudhra se connection nahi ho paaya. Backend URL ya CORS setting check karo.";
        }).finally(function () {
            button.textContent = "Regenerate";
            button.disabled = false;
        });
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
