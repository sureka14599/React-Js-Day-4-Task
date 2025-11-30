import React from 'react';

import SimpleMessage from './components/T02_Message.jsx';
import MultiplePropsComponent from './components/T03_MultiProps.jsx';
import DestructuringComponent from './components/T04_Destructure.jsx';
import BooleanPropComponent from './components/T05_IsStudent.jsx';
import DefaultPropsComponent from './components/T06_DefaultName.jsx';
import ListRenderer from './components/T07_Hobbies.jsx';
import UserInfoComponent from './components/T08_UserObject.jsx';
import ConditionalGreeting from './components/T09_Greeting.jsx';
import StyledText from './components/T10_StyledText.jsx';
import Clicker from './components/T11_Button.jsx';
import Card from './components/T12_Card.jsx';
import ParentCommunication from './components/T13_Parent.jsx';

export default function App() {

  const hobbiesList = ["Coding", "Reading", "Hiking", "Cooking"];
  const userDetails = {
    name: "Alex Johnson",
    email: "alex.j@example.com",
    phone: "555-123-4567"
  };

  const handleAlertClick = () => {
    alert("Button Clicked! Function passed as a prop.");
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>React Functional Components & Props Tasks</h1>
      
      {/* Task 1: Overview */}
      <h2>1. What are Props? (Overview)</h2>
      <p>
        **Props** (Properties) are read-only data passed from a **parent component** to a 
        **child component**. They are used for making components reusable and configuring 
        their behavior/appearance.
      </p>
      <hr />

      <h2>2. Simple Text Prop</h2>
      <SimpleMessage message="Hello from the App component!" />
      <hr />

      <h2>3. Multiple Props</h2>
      <MultiplePropsComponent name="Vetri" age={30} />
      <hr />

      <h2>4. Destructuring Props</h2>
      <DestructuringComponent name="Priya" city="Chennai" />
      <hr />

      <h2>5. Boolean Prop</h2>
      <BooleanPropComponent isStudent={true} />
      <BooleanPropComponent isStudent={false} />
      <hr />

      <h2>6. Default Props</h2>
      <DefaultPropsComponent name="Mark" /> {/* Uses provided prop */}
      <DefaultPropsComponent /> {/* Uses default prop */}
      <hr />

      <h2>7. List Rendering with Props (Array)</h2>
      <ListRenderer hobbies={hobbiesList} />
      <hr />

      <h2>8. Object Props</h2>
      <UserInfoComponent user={userDetails} />
      <hr />

      <h2>9. Conditional Rendering with Props</h2>
      <ConditionalGreeting name="Sanjay" />
      <ConditionalGreeting name={""} />
      <hr />

      <h2>10. Inline Styling with Props</h2>
      <StyledText text="This text is styled dynamically." color="purple" />
      <hr />

      <h2>11. Button Click Event with Props (Function)</h2>
      <Clicker onButtonClick={handleAlertClick} />
      <hr />

      <h2>12. Reusable Card Component</h2>
      <div style={{ display: 'flex', gap: '20px' }}>
        <Card title="Card One" description="A simple component used twice." />
        <Card title="Card Two" description="Demonstrating reusability." />
      </div>
      <hr />

      <h2>13. Child Component Communication (Parent to Children)</h2>
      <ParentCommunication />
    </div>
  );
}