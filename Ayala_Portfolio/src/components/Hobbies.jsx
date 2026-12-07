const hobbies = [
  { icon: "🏸", name: "Playing badminton" },
  { icon: "📱", name: "Watching TikTok videos" },
  { icon: "✍️", name: "Writing poems" },
  { icon: "✈️", name: "Traveling" },
];

export default function Hobbies() {
  return (
    <section id="hobbies" className="section">
      <div className="container">
        <h2>Hobbies</h2>
        <ul className="hobbies">
          {hobbies.map((hobby) => (
            <li key={hobby.name}>
              <span className="hobby-icon" aria-hidden="true">
                {hobby.icon}
              </span>
              {hobby.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}