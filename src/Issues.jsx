const issues = [
  {
    title: "Malfunctioning Traffic Lights",
    description: "Report traffic lights that are out of order, blinking, or timed incorrectly.",
    image: "/images/street light.jpg"
  },
  {
    title: "Potholes",
    description: "Alert the city to dangerous potholes on roads, bike lanes, and sidewalks.",
    image: "/images/pathholes.jpg"
  },
  {
    title: "Overflowing Dustbins",
    description: "Report public trash cans that are full and need to be emptied.",
    image: "/images/dustbin.jpg"
  }
];

 function Issues() {
  return (
    <section className="issues">
      <h2 className="issues-title">What's the issue?</h2>
      <div className="issues-container">
        {issues.map((item, index) => (
          <div key={index} className="issue-card">
            <img src={item.image} alt={item.title} className="issue-image" />
            <h3 className="issue-title">{item.title}</h3>
            <p className="issue-description">{item.description}</p>
            <a href="#" className="issue-link">Report Now →</a>
          </div>
        ))}
      </div>

      <div className="see-more">
        <button className="btn-secondary">See All Issue Categories</button>
      </div>
    </section>
  );
}
export default Issues;
