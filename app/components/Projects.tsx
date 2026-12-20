import Link from "next/link";

import { Card } from "./Card";
import type { ProjectItem } from "../types";

interface Props {
  projects: ProjectItem[];
}

export const Projects = (props: Props) => {
  const { projects } = props;

  return (
    <Card title="Projects">
      {projects.map((value) => (
        <div key={value.name} className="item">
          <h3 className="item-title">
            <Link href={value.url} target="_blank">
              {value.name}
            </Link>
          </h3>
          <p className="item-description">{value.description}</p>
        </div>
      ))}
    </Card>
  );
};
