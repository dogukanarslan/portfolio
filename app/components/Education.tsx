import { Card } from "./Card";
import type { EducationItem } from "../types";

interface Props {
  education: EducationItem[];
}

export const Education = (props: Props) => {
  const { education } = props;

  return (
    <Card title="Education">
      {education.map((value) => (
        <div key={value.name} className="item">
          <p className="item-title">{value.programme}</p>
          <h3 className="item-name">{value.name}</h3>
          <p className="item-date">{value.graduation}</p>
        </div>
      ))}
    </Card>
  );
};
