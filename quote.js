const quotes = [
        { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "motivation" },
        { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau", category: "motivation" },
        { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson", category: "motivation" },
        { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt", category: "motivation" },
        { text: "Life is what happens when you're busy making other plans.", author: "John Lennon", category: "life" },
        { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt", category: "motivation" },
        { text: "The purpose of our lives is to be happy.", author: "Dalai Lama", category: "life" },
        { text: "Act as if what you do makes a difference. It does.", author: "William James", category: "motivation" },
        { text: "Success is not the key to happiness. Happiness is the key to success.", author: "Albert Schweitzer", category: "motivation" },
        { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs", category: "motivation" },
        { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney", category: "motivation" },
        { text: "It always seems impossible until it’s done.", author: "Nelson Mandela", category: "motivation" },
        { text: "Don’t count the days, make the days count.", author: "Muhammad Ali", category: "motivation" },
        { text: "A person who never made a mistake never tried anything new.", author: "Albert Einstein", category: "wisdom" },
        { text: "The only limit to your impact is your imagination and commitment.", author: "Tony Robbins", category: "motivation" },
        { text: "Whether you think you can, or you think you can’t – you’re right.", author: "Henry Ford", category: "motivation" },
        { text: "In the end, it's not the years in your life that count. It's the life in your years.", author: "Abraham Lincoln", category: "life" },
        { text: "The purpose of life is not to be happy. It is to be useful, to be honorable, to be compassionate, to have it make some difference that you have lived and lived well.", author: "Ralph Waldo Emerson", category: "life" },
        { text: "Life is really simple, but we insist on making it complicated.", author: "Confucius", category: "life" },
        { text: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis", category: "motivation" },
        { text: "Dream, dream, dream. Dreams transform into thoughts and thoughts result in action.", author: "Dr. APJ Abdul Kalam", category: "motivation" },
        { text: "If you want to shine like a sun, first burn like a sun.", author: "Dr. APJ Abdul Kalam", category: "motivation" },
        { text: "Failure will never overtake me if my determination to succeed is strong enough.", author: "Dr. APJ Abdul Kalam", category: "motivation" },
        { text: "The best brains of the nation may be found on the last benches of the classroom.", author: "Dr. APJ Abdul Kalam", category: "wisdom" },
        { text: "Don’t take rest after your first victory because if you fail in the second, more lips are waiting to say that your first victory was just luck.", author: "Dr. APJ Abdul Kalam", category: "motivation" },
        { text: "All of us do not have equal talent. But, all of us have an equal opportunity to develop our talents.", author: "Dr. APJ Abdul Kalam", category: "wisdom" },
        { text: "Kill them with your success, bury them with your smile.", author: "Joseph Vijay", category: "motivation" },
        { text: "Thinking is the capital, enterprise is the way, and hard work is the solution.", author: "Dr. APJ Abdul Kalam", category: "wisdom" },
        { text: "Your attitude determines your direction.", author: "Tamil Arasan S", category: "motivation" },
        { text: "Keep your face always toward the sunshine, and shadows will fall behind you.", author: "Walt Whitman", category: "motivation" },
        { text: "A positive mind finds opportunity in everything.", author: "Tamil Arasan S", category: "wisdom" },
        { text: "The only true wisdom is in knowing you know nothing.", author: "Socrates", category: "wisdom" },
        { text: "An unexamined life is not worth living.", author: "Socrates", category: "wisdom" },
        { text: "The mind is everything. What you think you become.", author: "Buddha", category: "wisdom" },
        { text: "Love all, trust a few, do wrong to none.", author: "William Shakespeare", category: "love" },
        { text: "A day without laughter is a day wasted.", author: "Charlie Chaplin", category: "humor" },
        { text: "The journey of a thousand miles begins with one step.", author: "Lao Tzu", category: "wisdom" },
        { text: "We accept the love we think we deserve.", author: "Stephen Chbosky", category: "love" },
        { text: "Love is composed of a single soul inhabiting two bodies.", author: "Aristotle", category: "love" },
        { text: "Being deeply loved by someone gives you strength, while loving someone deeply gives you courage.", author: "Lao Tzu", category: "love" },
        { text: "I can resist everything except temptation.", author: "Oscar Wilde", category: "humor" },
        { text: "I’m not arguing, I’m just explaining why I’m right.", author: "Anonymous", category: "humor" },
        { text: "I used to think I was indecisive, but now I'm not too sure.", author: "Anonymous", category: "humor" },
        { text: "A friend is someone who knows all about you and still loves you.", author: "Socrates", category: "Friendship" },
        { text: "Friendship is born at that moment when one person says to another, 'What! You too? I thought I was the only one.", author: "Socrates", category: "Friendship" },
        { text: "A real friend is one who walks in when the rest of the world walks out.", author: "Buddha", category: "Friendship" },
        { text: "Good friends are like stars. You don’t always see them, but you know they’re always there.", author: "William Shakespeare", category: "Friendship" },
        { text: "Friendship isn’t about who you’ve known the longest. It’s about who walked into your life, said 'I’m here for you,' and proved it.", author: "Charlie Chaplin", category: "Friendship" },
        { text: "True friendship multiplies the good in life and divides its evils.", author: "Lao Tzu", category: "Friendship" },
        { text: "Friends are the siblings God never gave us.", author: "Mencius", category: "Friendship" },
        { text: "A true friend is one soul in two bodies.", author: "Aristotle", category: "Friendship" },
        { text: "Friendship is the only cement that will ever hold the world together.", author: "Woodrow Wilson", category: "Friendship" },
        { text: "A good friend is like a four-leaf clover: hard to find and lucky to have.", author: " Irish Proverb", category: "Friendship" },
    ];

let currentQuoteIndex = 0;
let savedQuotes = JSON.parse(localStorage.getItem("savedQuotes")) || [];
let filteredQuotes = quotes;
const autoChangeTime = 10000;
function displayQuote(quote) {
    const quoteElement = document.getElementById('quote');
    const authorElement = document.getElementById('author');
    quoteElement.innerText = `"${quote.text}"`;
    authorElement.innerText = `- ${quote.author}`;
}
// Filter quotes based on category
function filterQuotes() {
    const selectedCategory = document.getElementById("categorySelect").value;
    filteredQuotes = selectedCategory === "all" ? quotes : quotes.filter(quote => quote.category === selectedCategory);
    currentQuoteIndex = 0;

    if (filteredQuotes.length > 0) {
        displayQuote(filteredQuotes[currentQuoteIndex]);
    } else {
        alert("No quotes found for the selected category.");
    }
}

// Navigate to the next quote
function nextQuote() {
    currentQuoteIndex = (currentQuoteIndex + 1) % filteredQuotes.length;
    displayQuote(filteredQuotes[currentQuoteIndex]);
}

// Navigate to the previous quote
function prevQuote() {
    currentQuoteIndex = (currentQuoteIndex - 1 + filteredQuotes.length) % filteredQuotes.length;
    displayQuote(filteredQuotes[currentQuoteIndex]);
} 

// Save the current quote
function saveQuote() {
    if (!savedQuotes.some(quote => quote.text === currentQuote.text)) {
        savedQuotes.push(currentQuote);
        localStorage.setItem("savedQuotes", JSON.stringify(savedQuotes));
        updateSavedList();
        alert("Quote saved!");
    } else {
        alert("Quote already saved!");
    }
}

// Update the saved quotes list
function updateSavedList() {
    const savedList = document.getElementById('saved-list');
    savedList.innerHTML = '';
    savedQuotes.forEach((quote) => {
        const li = document.createElement('li');
        li.innerText = `"${quote.text}" - ${quote.author}`;
        savedList.appendChild(li);
    });
}


// Modal Handling
const modal = document.getElementById("quote-modal");

function openModal() {
    modal.style.display = "block";
}

function closeModal() {
    modal.style.display = "none";
}

function addCustomQuote() {
    const quoteText = document.getElementById("newQuoteText").value;
    const quoteAuthor = document.getElementById("newQuoteAuthor").value;
    const quoteCategory = document.getElementById("newQuoteCategory").value;

    if (quoteText && quoteAuthor) {
        const newQuote = {
            text: quoteText,
            author: quoteAuthor,
            category: quoteCategory
        };

        // Save the new quote to the list (you may want to save it locally as well)
        quotes.push(newQuote);
        alert("Quote added successfully!");
        closeModal();
        displayQuote(newQuote); // Show the newly added quote
    } else {
        alert("Please fill in both the quote and author fields.");
    }
}

// Close modal when clicking outside the content
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

// Copy the current quote to clipboard
function copyQuote() {
    const quote = `${filteredQuotes[currentQuoteIndex].text} - ${filteredQuotes[currentQuoteIndex].author}`;
    navigator.clipboard.writeText(quote);
    alert("Quote copied to clipboard!");
}

// Tweet the current quote
function tweetQuote() {
    const quote = `${filteredQuotes[currentQuoteIndex].text} - ${filteredQuotes[currentQuoteIndex].author}`;
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(quote)}`;
    
    // Ensure it is triggered directly from a user interaction
    setTimeout(() => {
        window.open(tweetUrl, '_blank');
    }, 100);
}


// Search quotes
function searchQuote() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const filtered = quotes.filter(quote => quote.text.toLowerCase().includes(searchInput));
    if (filtered.length > 0) {
        currentQuoteIndex = 0;
        filteredQuotes = filtered;
        displayQuote(filteredQuotes[currentQuoteIndex]);
    } else {
        alert("No matching quotes found.");
    }
}
// Initial Display
displayQuote(quotes[0].text, quotes[0].author);


// Dark mode toggle
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀️ Light Mode' : '🌙 Dark Mode';
});

// Auto-switch quotes
setInterval(nextQuote, autoChangeTime);

// Event listeners
document.getElementById('next-quote').addEventListener('click', nextQuote);
document.getElementById('prev-quote').addEventListener('click', prevQuote);
document.getElementById('save-quote').addEventListener('click', saveQuote);
document.getElementById('copy-quote').addEventListener('click', copyQuote);
document.getElementById('tweet-quote').addEventListener('click', tweetQuote);
document.getElementById('searchInput').addEventListener('input', searchQuote);
document.getElementById('categorySelect').addEventListener('change', filterQuotes);
document.getElementById('add-quote').addEventListener('click', addCustomQuote);

// Initial quote load
displayQuote(filteredQuotes[currentQuoteIndex]);
updateSavedList();