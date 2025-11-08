//password generator
const passwordLength = 14;
const includeLowercase = true;
const includeUppercase = true;
const includeSymbols = true;
const includeNumbers = true;

function generatePassword(includeSymbols , includeLowercase , passwordLength , includeNumbers ,includeUppercase ){
    const lowercaseChars="abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const symbolChars="@#$%^&*()-_+=,.<>?/`";
    const numberChars="1234567890";

    let allowedChars = "";
    let password = "";
    
    allowedChars += includeLowercase ? lowercaseChars : "";
    allowedChars += includeSymbols ? symbolChars : "";
    allowedChars += includeUppercase ? uppercaseChars : "";
    allowedChars += includeNumbers ? numberChars : "";

if(passwordLength <= 0){
              return `password length must be atleast one`;
            
    }
if(allowedChars.length === 0){
        return `atleast one set of charcters must be selected `;
        
}
   
for(i = 0 ;i < passwordLength ;i++){
    const randomIndex = Math.floor(Math.random() * allowedChars.length);
    password += allowedChars[randomIndex]
}
    return password;
}

const password = generatePassword(includeSymbols , 
                                includeLowercase ,
                                 passwordLength , 
                                 includeNumbers ,
                                 includeUppercase );

console.log(`generated Password : ${password}`)