import React from "react";
/**
 * MEDIUM & HARD
 */
class BasicInfo extends React.Component {
    render() {
        const person = this.props.person;

        return (
        <div>
            <h2>Basic Information:</h2>
            <p>Name: {person.name}</p>
            <p>Phone: {person.phone}</p>
            <p>Date of Birth: {person.dob}</p>
        </div>
        );
    }
}

export default BasicInfo;
