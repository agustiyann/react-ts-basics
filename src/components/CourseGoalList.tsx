import type { ReactNode } from "preact/compat";
import type { CourseGoal } from "../app";
import CourseGoalItem from "./CourseGoal";
import InfoBox from "./InfoBox";

type CourseGoalListProps = {
  goals: CourseGoal[];
  onDeleteGoal: (id: number) => void;
}

export default function CourseGoalList({ goals, onDeleteGoal }: CourseGoalListProps) {
  if (goals.length === 0) {
    return (
      <InfoBox mode="hint">
        You have no goals yet. Start adding some!
      </InfoBox>
    )
  }

  let warningBox: ReactNode;

  if (goals.length >= 4) {
    warningBox = (
      <InfoBox mode="warning" severity="medium">
        Your collecting a lot of goals. Don't put too much in your plate!
      </InfoBox>
    )
  }

  return (
    <>
      {warningBox}
      <ul>
        {goals.map((goal) => {
          return (
            <li key={goal.id}>
              <CourseGoalItem title={goal.title} onDelete={() => onDeleteGoal(goal.id)}>
                <p>{goal.description}</p>
              </CourseGoalItem>
            </li>
          )
        })}
      </ul>
    </>
  )
}