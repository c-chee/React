# Basic Info React App
React GI week 1

## Overview
This project is a React application that displays basic contact information progressing hard-coded data to dynamically rendering multiple contacts.

The final version displays multiple people, each with their own information and image.

---

## Assignment Requirements Completed

### Very Easy
The `App` component renders a div containing hard-coded personal information.

### Easy
A constructor was added to the `App` component using `props`, `super(props)`, and initializing `this.state` with a `person` object.

### Medium
Hard-coded data was replaced with data stored in `this.state.person`.  
A reusable component called `BasicInfo` was created and receives data through props.

### Hard
State was updated to store an array of people instead of a single person.  
The application now iterates over the array using `.map()` and renders multiple `BasicInfo` components dynamically while keeping contact data in top-level state.  
Images and optional styling were added to improve display.

---

## Features
- Displays multiple contacts
- Reusable component for contact display
- Uses React class components
- Uses state and props
- Supports images for each contact
- Basic styling for readability

---

## How to Run the Project
Install dependencies
- npm install

Start development server
- npm start

App runs at: 
- http://localhost:3000

---

## Technologies Used
- React
- JavaScript
- HTML/CSS
