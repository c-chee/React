import React from "react";

/**
 * VERY EASY:
 * Inside of your ‘App’ class ‘render’ method, return a div with your basic information for example name, number, date of birth, etc. This div should be hard-coded to prepare for the Medium Challenge.
 */
// class App extends React.Component {
//   render() {
//     return (
//       <div>
//         <h2>Basic Information:</h2>
//         <p>Name: Christine C.</p>
//         <p>Phone: 123-456-7890</p>
//         <p>Date of Birth: Dec 12, 2000</p>
//       </div>
//     );
//   }
// }

/**
 * EASY: 
 * Create a ‘constructor’ that takes in ‘props’ , call the ‘super()’ method, and set ‘this.state’ to an empty object inside of the ‘App’ class. Inside of ‘this.state’ create a ‘person’ property and set it to an empty object
 */
// class App extends React.Component {
//   constructor(props) {
//     super(props);

//     this.state = {
//       person: {}
//     };
//   }

//   render() {
//     return (
//       <div>
//         <h2>Basic Information:</h2>
//         <p>Name: Christine C.</p>
//         <p>Phone: 123-456-7890</p>
//         <p>Date of Birth: Dec 12, 2000</p>
//       </div>
//     );
//   }
// }

/**
 * MEDIUM
 * Replace all of the hard-coded data with data from ‘this.state.person’ in the constructor.  Then take the returned ‘div’ and create a component, pass state into it and import it as ‘BasicInfo’. (This challenge should not change the look of the page)
 */
// import BasicInfo from "./basicInfo";

// class App extends React.Component {
//   constructor(props) {
//     super(props);

//     this.state = {
//       person: {
//         name: "Christine C.",
//         phone: "123-456-7890",
//         dob: "Dec 12, 2000"
//       }
//     };
//   }

//   render() {
//     return (
//       <div>
//         <BasicInfo person={this.state.person} />
//       </div>
//     );
//   }
// }

/**
 * HARD
 * Now that you have a basic react app to display one person’s worth of information, now modify the app to iterate over an array of people’s basic information, while still keeping the new list of contacts in the top-level of state.
(Optional: add styling to space out each person’s info)
 */
import BasicInfo from "./basicInfo";

class App extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      people: [
        { 
          image: "/images/chiikawa_momonga.webp",
          name: "Christine C.", 
          phone: "123-456-7890", 
          dob: "Dec 12, 2000" 
        },
        { 
          image: "/images/chiikawa_shisa.png",
          name: "Stephanie P.", 
          phone: "234-567-8910", 
          dob: "Nov 11, 1999" 
        },
        { 
          image: "/images/chiikawa_main.png",
          name: "Cynthia R.", 
          phone: "345-678-9120", 
          dob: "Oct 10, 1998" 
        }
      ]
    };

  }

  render() {
      return (
        <div className = "info-card-container">
          {this.state.people.map((person, index) => (
              <BasicInfo key={index} person={person} />
          ))}
        </div>
      );
  }
}

export default App;
