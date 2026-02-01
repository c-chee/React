import React from "react";
/**
 * MEDIUM & HARD
 */
class BasicInfo extends React.Component {
    render() {
        const person = this.props.person;

        return (
            <div className = "info-card">
                <div className = "img-container">
                    <img
                        src={person.image}
                        alt={person.name}
                        style={{ width: "120px" }}
                    />
                </div>
                
                <div classsName = "personal-info-container">
                    <h2>Employee Information</h2>
                    <p>Name: {person.name}</p>
                    <p>Phone: {person.phone}</p>
                    <p>Date of Birth: {person.dob}</p>
                </div>

            </div>
        );
    }
}

export default BasicInfo;
