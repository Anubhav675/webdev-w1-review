const fs = require('fs');

fs.readFile('./sample.txt', 'utf8' , (err, data) => {
    if (err) {
        console.error("Error reading file:", err);
        return;
    } else {
        console.log("File contents:", data);
    }   

});

fs.writeFile('./output.txt', 'This is test output', (err) => {
    if (err) {
        console.error("Error writing file:", err);
        return;
    }
    console.log("Successfully written to output.txt");
});