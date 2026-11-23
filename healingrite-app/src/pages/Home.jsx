export default function Home() {
  return (
    <div className="container my-4">
      <div className="row g-4">
        {/* Coluna Principal (Conteúdo) */}
        <div className="col-12 col-md-8">
          <section className="p-4 bg-white border rounded shadow-sm">
            <article>
              <h1 className="display-6 fw-bold mb-3 text-dark">
                Começo do projeto de web
              </h1>
              <p className="lead text-muted mb-0">
                Quero fazer um projeto de farmácia para gerenciamento de produtos e atendimento.
              </p>
            </article>
          </section>
        </div>

        {/* Coluna Lateral (Sidebar/Aside) */}
        <div className="col-12 col-md-4">
          <aside className="p-3 bg-white border-start border-4 border-primary rounded shadow-sm">
            <p className="mb-0 text-secondary">
              Compre remédios com os melhores preços
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}