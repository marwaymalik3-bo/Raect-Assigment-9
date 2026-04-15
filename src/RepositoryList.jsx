import RepoCard from "./RepoCard";

function RepositoryList() {

  const repositories = [
    {
      name: "linux",
      description: "Linux kernel source tree",
      language: "C",
      stars: "150k",
    },
    {
      name: "git",
      description: "Version control system",
      language: "C",
      stars: "120k",
    },
    {
      name: "subsurface",
      description: "Dive log software",
      language: "C++",
      stars: "5k",
    },
    {
      name: "react-clone",
      description: "React practice project",
      language: "JavaScript",
      stars: "2k",
    },
    {
      name: "portfolio",
      description: "Personal portfolio website",
      language: "HTML/CSS",
      stars: "1k",
    },
  ];

  return (
    <div>
      {repositories.map((repo, index) => (
        <RepoCard
          key={index}
          repoName={repo.name}
          description={repo.description}
          language={repo.language}
          stars={repo.stars}
        >
          🔥 Open Source Project
        </RepoCard>
      ))}
    </div>
  );
}

export default RepositoryList;