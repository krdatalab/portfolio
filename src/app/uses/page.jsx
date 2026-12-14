export const metadata = {
  title: "Portfolio - Uses",
  description: "Software, hardware, and tools I use for my projects.",
};

const categories = [
  {
    name: "Data and reporting",
    items: [
      {
        name: "SQL Server",
        logo: "/portfolio/sql.svg",
        description: "Used for data analysis and supported by professional SQL Server training.",
      },
      {
        name: "Python",
        logo: "/portfolio/python.svg",
        description: "Applied to data analysis, algorithms, and data structures.",
      },
      {
        name: "Power BI",
        logo: "/portfolio/powerbi.svg",
        description: "Used for data visualization and professional reporting.",
      },
      {
        name: "Tableau",
        logo: "/portfolio/tableau.svg",
        description: "Used to build clear, data-informed visual presentations.",
      },
    ],
  },
  {
    name: "Education and documentation",
    items: [
      {
        name: "Canvas",
        logo: "/portfolio/uses/vscode.svg",
        description: "Used to develop, review, edit, and publish accessible lessons and assessments.",
      },
      {
        name: "Google Colab",
        logo: "/portfolio/uses/google-colab.svg",
        description: "Used as a cloud workspace for analytical and data work.",
      },
      {
        name: "Microsoft Office 365",
        logo: "/portfolio/uses/windows.svg",
        description: "Used for operational reporting, documentation, analysis, and communication.",
      },
    ],
  },
];

export default function Uses() {
  return (
    <main className="page uses-page">
      <header className="uses-intro">
        <h1 className="uses-title">Software I use, gadgets I love, and other things I recommend.</h1>
      </header>

      <div className="uses-categories">
        {categories.map((category) => (
          <section className="uses-category" key={category.name}>
            <h2 className="uses-category-title">{category.name}</h2>
            <ul className="uses-list">
              {category.items.map((item) => (
                <li className="uses-item" key={item.name}>
                  <span className="uses-logo-tile">
                    <img className="uses-logo" src={item.logo} alt="" width="32" height="32" />
                  </span>
                  <div className="uses-item-copy">
                    <h3 className="uses-item-title">{item.name}</h3>
                    <p className="uses-item-description">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
