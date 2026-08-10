//Implement function for alert prompt for visitor name, function for light, auto, dark mode
//Implement a !visitorName in the event user presses cancel or doesnt type anything or null input

const greeting = "Welcome to Kwong's portfolio page!!!"
let visitorName = prompt("Welcome! Please sign in!");
 if (!visitorName) {
    alert('Please key in a name!');
} else {
    alert(`Hello, ${visitorName}! ${greeting}`);
}

//Theme toggle function — light auto dark
//searches index.html for respective button ID and put it to js variable
const lightModeBtn = document.getElementById('light-mode-btn');
const darkModeBtn = document.getElementById('dark-mode-btn');
const autoModeBtn = document.getElementById('auto-mode-btn');

/*clear all initial states or between presses*/
function clearActive() {
    lightModeBtn.classList.remove('active');
    darkModeBtn.classList.remove('active');
    autoModeBtn.classList.remove('active');
}

//Checks visitor system's current theme preference, whether its light dark and follows accordingly
function applySystemPreference() {
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    document.body.classList.toggle('light-mode', prefersLight);
}

/*Mechanism:
1. Search through index.html for <body>
2. If user selects lightmode, body tag's class will have an added 'light-mode'
3. This will force styles.css to follow body.lightmode colors
4. Since we defined colors for custom variable, it will be used in every css function
5. Clear current status
6. If user switches to darkmode, the body tag's light-mode class will be removed. And the :root colors will then be used*/

//Light mode function. Look into Index.html's <body> 
function setLightMode() {
    document.body.classList.add('light-mode'); //classList function gives access to current element's list of CSS classes
    clearActive();
    lightModeBtn.classList.add('active');
}

//Dark mode function
function setDarkMode() {
    document.body.classList.remove('light-mode');
    clearActive();
    darkModeBtn.classList.add('active');
}

//Auto mode function
function setAutoMode() {
    applySystemPreference(); //call function defined above
    clearActive();
    autoModeBtn.classList.add('active');
}

//Watch for event for light dark auto mode button pressing
lightModeBtn.addEventListener('click', setLightMode);
darkModeBtn.addEventListener('click', setDarkMode);
autoModeBtn.addEventListener('click', setAutoMode);


//Setting Dark Mode to be default when loading in
setDarkMode();