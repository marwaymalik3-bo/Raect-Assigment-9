function ProfileHeader({ name, username, bio, avatar }) {
  return (
    <div>
      <img src={avatar} width="100" />
      <h2>{name}</h2>
      <p>@{username}</p>
      <p>{bio}</p>
    </div>
  );
}


export default ProfileHeader;