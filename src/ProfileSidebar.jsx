function ProfileSidebar({ followers, following, location, website }) {
  return (
    <div>
      <p>Followers: {followers}</p>
      <p>Following: {following}</p>
      <p>Location: {location}</p>
      <p>Website: {website}</p>
    </div>
  );
}

export default ProfileSidebar;


<ProfileSidebar
  followers="200k"
  following="0"
  location="Finland"
  website="https://linuxfoundation.org"
/>