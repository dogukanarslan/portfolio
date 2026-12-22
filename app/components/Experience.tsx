import { Card } from "./Card";
import type { ExperienceItem } from "../types";

interface Props {
  experience: ExperienceItem[];
}

export const Experience = (props: Props) => {
  const { experience } = props;

  return (
    <Card title="Experience">
      {experience.map((value) => (
        <div key={value.name} className="item">
          <h3 className="item-name">{value.name}</h3>
          <p className="item-title">{value.position}</p>
          <p className="item-date">
            {value.startDate} - {value.endDate ?? "Present"}
          </p>
          <p className="item-location">{value.location}</p>
        </div>
      ))}
    </Card>
  );
};
