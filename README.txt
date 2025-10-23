Requirements
• index.html
  ○ A title describing what the app does              // Line 13: <header>
  ○ A button to fetch the data                        // Line 26: <button type="button" id="output-button">Fetch the kibbies!</button>
  ○ A div or similar tag/space to display the data    // Line 22: <div id="output-area" class="output">
• style.css
  ○ generally, make the page look nice with basic styles                                    // All Lines: style.css
  ○ the displayed data should be in a card/grid/flexbox of columns and rows or in a table.  // ⚠️ Line 48: ***script.js***
    ▪ See the examples for ideas for displaying images with info.
• script.js
  ○ a button with event listener to call a function to fetch the api data                           // Line 54: outputButton.onclick = fetchCats;
  ○ fetch()                                                                                         // Line 15: const response = await fetch()
  ○ async await (needs try-catch)                                                                   // Line 15: try{} | Line 49: catch (error){}
  ○ createElements in the html div (or similar) to display the data–or table rows if using a table. // Lines 22-48: let table = `<table>` <...>
  ○ display any fetching errors on the page, not in the console (see recipe example)                // Line 50: outputArea.innerHTML = "Something went wrong. Please try again.";


Extra Credit
• Add a search box and another button...    // index.html ... Lines 31-40: <section>
  ...to fetch specific info from the API.   // script.js .... Lines 56-91: const fetchBreed = async () => {}
• Display the fetched info...               // script.js .... Lines 71-85: examineArea.innerHTML = `...`
  ...or a message if the item not found.    // script.js .... Line 87: examineArea.innerHTML = "ID not recognized. Please try again.";