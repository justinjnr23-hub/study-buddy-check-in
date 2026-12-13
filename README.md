# Study Buddy Check-in
study buddy check in is a website that records study hours, learning track and mood.

## Requirements
-  modern browsers(chrome,edge,firefox)
- Vscode + live server extension



## installations
```bash
1. get the code 
git clone https://github.com/justinjnr23-hub/study-buddy-check-in.git
2. Navigate into the folder
cd study_Buddy-check-in
```
## Github page
Github page url
[https://justinjnr23-hub.github.io/study-buddy-check-in/]
## Page redirection 
I used window.location.replace("index.html") because this replaces current url or page and cant go back using back button
## Bug Encountered 
My study hours were initially stored as a string instead of a number.
 - **cause**: i used hour.value without converting it
 - **fix**: I used Number(hour.value) to convert the input into a number 

