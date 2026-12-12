# BMI Calculator with Node.js

**Name:** Hadiya Sarwari  
**Group:** SE-2510  
**Assignment 1:** Server-Side Programming Fundamentals with Node.js

## Objective
To learn Node.js routing and HTTP requests by building a BMI calculator with Express.  

## What is this project?
I made a small website that calculates BMI (Body Mass Index). You type your weight and height, press **Calculate**, and it shows your BMI and your category.

$$BMI = \frac{weight\ (kg)}{height^{2}\ (m^{2})}$$

The categories and their colors are:

Underweight: BMI below 18.5 (blue)

Normal weight: BMI from 18.5 to below 25 (green)

Overweight: BMI from 25 to below 30 (yellow)

Obese: BMI 30 and above (red)

The ranges in the task leave small gaps (between 24.9 and 25, and between 29.9 and 30), so I used "below 25" and "below 30".

## How to run it
First I type npm install in the terminal, and then I type node server.js. After that, I open http://localhost:3000 in the browser.

## Files in my project
- `server.js`: the server and the BMI calculation
- `public/style.css`: the colors and design
- `package.json`: project information and the packages I used
- `screenshots/`: pictures of my work

## What I did, step by step

### Step 1: I created the project
First, I checked that Node.js and npm were installed on my computer.

![Node.js and npm versions](screenshots/01.png)

Then I made a folder called bmi-calculator and ran npm init -y. This created the package.json file.

![Project initialization](screenshots/02.png)

After that, I installed Express with npm install express. Express makes it easier to build a server.

![Express installation](screenshots/03.png)

### Step 2: I made the server
I wrote a simple server in server.js that runs on port 3000. At first it only showed one message, so I could test that it works.

![Server code](screenshots/04.png)

I started it with node server.js.

![Server running](screenshots/05.png)

Then I opened it in the browser and saw my message.

![First response in the browser](screenshots/06.png)

### Step 3: I read the form data
I added this line to my code: app.use(express.urlencoded({ extended: true })).

It lets the server read what the user types in the form. The data is saved in req.body. You can see this line in the server code picture in Step 2.

### Step 4: I made the form and the calculation
I made two routes. The first one, GET /, shows the form. The second one, POST /calculate-bmi, takes the weight and height and calculates the BMI.

![The form before I added the design](screenshots/07.png)

![My code](screenshots/13.png)

### Step 5: I tested the results
I tried different numbers to see each result and its color.

![Underweight result](screenshots/14.png)

![Normal result](screenshots/08.png)

![Overweight result](screenshots/10.png)

![Obese result](screenshots/11.png)

### Step 6: I checked for wrong input
The server accepts only numbers bigger than 0. If the input is wrong, it shows an error message.

![Error message](screenshots/09.png)

### Step 7: I added the design
The page looked very plain, so I added a CSS file. I put the form in a card, used purple and pink colors, and gave each result its own color.

![My CSS code](screenshots/12.png)

## What I learned
I built this project one step at a time. I had some small problems: I spelled the folder name wrong, and one time my code was not saved correctly, so the server did not start. I fixed both.

I learned how to create a server, the difference between GET and POST, how to get data from a form, and why the server must check the input.