// 1. HTML से बटन को उसकी सही ID ('Theme') से सेलेक्ट किया
const btn = document.getElementById('Theme');

// 2. 'button' की जगह सही इवेंट 'click' का इस्तेमाल किया
btn.addEventListener('click', function(e) {
    // फॉर्म सबमिशन रोकने की यहाँ ज़रूरत नहीं है, पर आप रख सकते हैं
    e.preventDefault(); 
    
    // 3. body टैग पर 'dark-theme' नाम की CSS क्लास को टॉगल (जोड़ना/हटाना) करना
    document.body.classList.toggle('dark-theme');
    
    // 4. यह चेक करने के लिए कि अभी कौन सी थीम एक्टिव है, ताकि बटन का नाम बदल सकें
    if (document.body.classList.contains('dark-theme')) {
        btn.innerText = 'Dark Theme'; // अगर डार्क थीम लग गई है
    } else {
        btn.innerText = 'Light Theme'; // अगर डार्क थीम हट गई है (लाइट थीम)
    }
});