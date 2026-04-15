function RepoCard({ repoName, description, language, stars, children }) {
  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h3>{repoName}</h3>
      <p>{description}</p>
      <p>Language: {language}</p>
      <p>⭐ {stars}</p>

      {/* Children */}
      <div>{children}</div>
    </div>
  );
}

export default RepoCard;