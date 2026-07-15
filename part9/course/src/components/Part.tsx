import type { CoursePart } from "../App";

interface Props {
  part: CoursePart;
}

const assertNever = (value: never): never => {
  throw new Error(`Unhandled discriminated union member: ${JSON.stringify(value)}`);
};

const Part = ({ part }: Props) => {
  switch (part.kind) {
    case "basic":
      return (
        <div style={{ marginBottom: "1rem" }}>
          <strong>
            {part.name} {part.exerciseCount}
          </strong>
          <br />
          <em>{part.description}</em>
        </div>
      );

    case "group":
      return (
        <div style={{ marginBottom: "1rem" }}>
          <strong>
            {part.name} {part.exerciseCount}
          </strong>
          <br />
          project exercises {part.groupProjectCount}
        </div>
      );

    case "background":
      return (
        <div style={{ marginBottom: "1rem" }}>
          <strong>
            {part.name} {part.exerciseCount}
          </strong>
          <br />
          <em>{part.description}</em>
          <br />
          submit to {part.backgroundMaterial}
        </div>
      );

    case "special":
      return (
        <div style={{ marginBottom: "1rem" }}>
          <strong>
            {part.name} {part.exerciseCount}
          </strong>
          <br />
          <em>{part.description}</em>
          <br />
          required skills: {part.requirements.join(", ")}
        </div>
      );

    default:
      return assertNever(part);
  }
};

export default Part;