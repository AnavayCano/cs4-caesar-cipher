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

    // Create empty string to store result
    let result = "";
    let resultDisplay = document.getElementById("result");

    // Loop through message characters
    for(let i = 0; i < message.length; i++) {
        // Get the current character (.charAt(i)
        let currChar = message.charAt(i);

        // Convert to lowercase (.toLowerCase())
        currChar = currChar.toLowerCase();

        // Convert to a number (alpha.indexOf(currentChar))
        let charIndex = alpha.indexOf(currChar);

        // Apply formula (x + key) % 26 = encrypted number
        let encryptedNum = (charIndex + key) % 26;
        
        // Convert new char number to character alpha[encryptedValue]
        let newChar = alpha[encryptedNum];

        // Add encrypt character to a result string
        result = result + newChar;
    }

    // Set encrypted message result text on screen
    resultDisplay.value = result;
}

function decrypt() {
    console.log("Decrypt");

    // Get encrypted message
    let encryptedMessage = result.value;
    result = "";
    console.log(encryptedMessage);

    // Loop through encrypted message
    for(let i = 0; i < encryptedMessage.length; i++) {
        // Get current character
        let currChar = encryptedMessage.charAt(i);

        // Convert to number
        let charIndex = alpha.indexOf(currChar);

        // Apply formula
        let decryptedNum = (charIndex - key) % 26;

        // Convert new char back
        let newChar = alpha[decryptedNum];

        // Add decrypt character to result string
        result = result + newChar
        console.log(result);
    }

    // Set decrypted message result on screen
    // resultDisplay.value = result;
    
}