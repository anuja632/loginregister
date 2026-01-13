import { Link } from "react-router-dom";
import "./assets/Home.css"; // We'll add styling here

function Home() {
  return (
    <div className="home-container">
      <div className="overlay">
   <h1>Discover Your Next Adventure</h1>
        <p className="home-subtitle">
          Join our community of explorers and innovators. Whether you’re looking to learn, connect, or grow, we provide the tools and inspiration to make it happen. Your journey starts here!
        </p>        <div className="buttons">
          <Link to="/register" className="beautiful-button">
            Register
          </Link>
          <Link to="/login" className="greenbtn">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
