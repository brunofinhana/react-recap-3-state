import React from "react"
import Avatar from "./Avatar"
import Info from "./Info"
import ContactButton from "./ContactButton"

export default function ProfileCard() {
    // Here'll be state hooks
    const [likes, setLikes] = React.useState(0);
    const [darkMode, setDarkMode] = React.useState(false);
    const [showDetails, setShowDetails] = React.useState(true);

    const user = {
    name: "Bruno Finhana",
    occupation: "Software Engineer",
    image: "https://i.pravatar.cc/150?img=13",
    skills: ["React", "JavaScript", "UI Design"]
  };

    //    ====================================

     function handleLike() {
    setLikes(likes + 1);
  }

  function toggleTheme() {
    setDarkMode(!darkMode);
  }

  function toggleDetails() {
    setShowDetails(!showDetails);
  }

  const cardStyle = {
    background: darkMode ? "#222" : "white",
    color: darkMode ? "#f2f2f2" : "#222",
    transition: "0.3s",
  };

  return (
    <div className="card" style={cardStyle}>
      <Avatar image={user.image} />
      <Info
        name={user.name}
        occupation={user.occupation}
        skills={user.skills}
        showDetails={showDetails}
      />
      <div className="buttons">
        <button onClick={handleLike}>❤️ {likes}</button>
        <button onClick={toggleDetails}>
          {showDetails ? "Hide Details" : "Show Details"}
        </button>
        <button onClick={toggleTheme}>
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>
      <ContactButton />
    </div>
  );

}