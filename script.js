console.log("Script staretd");

const alpha = ["a", "b", "c", "d", "e", "f", "g", 'h', "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"];

function encrypt() {
    console.log("Encrypt");
    // Get message
    let messageInput = document.getElementById("messageInput");
    let message = messageInput.value;

    // Get key
    let keyInput = document.getElementById("key");
    let key = parseInt(keyInput.value);

    // Loop through message characters
    for(let i = 0; i < message.length; i++) {
        let curr = message.charAt(i);
        let currChar = curr.toLowercase();
        

    }
        // Get the current character (.charAt(i))

        // Convert to lowercase (.toLowercase())

        // Convert to a number (alpha.indexOf(currentChar))

        // Apply formula
        
        // Convert new char number to character alpha[encryptedValue]

        // Add encrypt character to a result string

    // Set encrypted message result text on screen
}

function decrypt() {
    console.log("Decrypt");
}