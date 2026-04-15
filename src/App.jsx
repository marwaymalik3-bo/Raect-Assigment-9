import ProfileHeader from "./ProfileHeader";
import ProfileSidebar from "./ProfileSidebar";
import RepositoryList from "./RepositoryList";
import "./App.css";

function App() {
  return (
    <div className="container">

      <div className="sidebar">
        <ProfileSidebar
          followers="200k"
          following="0"
          location="Finland"
          website="https://linuxfoundation.org"
        />
      </div>

      <div className="main">
        <ProfileHeader
          name="Malik Amir"
          username="@MAlikAmir"
          bio="Creator of Linux and Git"
          avatar="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK9WCEvGpdiEL8f8FjVqYTXfcrR5xF7b_u_w&s"
        />

        <RepositoryList />
      </div>

    </div>
  );
}

export default App;