import { Link } from "react-router-dom";
import { appRoutes, navigationGroups } from "../app/routes";
import { Page } from "../shared/components/Page/Page";
import { PageSectionGroup } from "../shared/components/Page/PageSectionGroup";

export function HomePage() {
  const routeLinks = navigationGroups.flatMap((group) => group.links);

  return (
    <Page
      eyebrow="Estudos React"
      title="Um repositório dedicado a prática e experimentação"
      description="Aqui ficam os exemplos, exercícios e módulos usados para estudar React e suas funcionalidades no dia a dia."
    >
      <PageSectionGroup title="Qual o contexto deste repositório?">
        <div className="page-copy-block">
          <p>
            Este projeto reúne estudos de React organizados por tema, com o
            objetivo de praticar conceitos em pequenas implementações isoladas.
          </p>
          <p>
            A ideia é separar esse laboratório técnico do portfólio pessoal,
            deixando cada repositório com um propósito mais claro.
          </p>
        </div>
      </PageSectionGroup>
      <PageSectionGroup title="Explorar módulos de estudo">
        <div className="page-route-grid">
          {routeLinks
            .filter((link) => link.to !== appRoutes.home)
            .map((link) => (
              <Link className="page-route-card" key={link.to} to={link.to}>
                <strong>{link.label}</strong>
                <p>{link.description}</p>
              </Link>
            ))}
        </div>
      </PageSectionGroup>
    </Page>
  );
}
