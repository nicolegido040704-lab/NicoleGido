const favorites = [
  {
    title: "Movies",
    image: "movies.png",
    items: ["The House of Us", "The 7 Sundays", "Hello, Love, Goodbye"],
  },
  {
    title: "Foods",
    image: "food.png",
    items: ["Takoyaki", "Burger", "fries", "Spaghetti"],
  },
  {
    title: "Drinks",
    image: "drinks.png",
    items: ["Milktea", "Coke", "Sprite", "Hot Milo"],
  },
];

export default function Favorites() {
  return (
    <section id="favorites" className="section pale">
      <div className="container">
        <h2>Favorites</h2>
        <div className="fav-grid">
          {favorites.map((fav) => (
            <article key={fav.title} className="fav-card">
              <div className="fav-img">
                {fav.image ? (
                  <img src={fav.image} alt={`Nicole's favorite ${fav.title.toLowerCase()}`} />
                ) : (
                  <span>{fav.title} image here</span>
                )}
              </div>
              <h3>{fav.title}</h3>
              <ul>
                {fav.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}