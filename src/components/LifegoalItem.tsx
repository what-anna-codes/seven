import { Lifegoal as LifegoalType } from "@/components/generated/graphql";
import { useQuery } from "@apollo/client/react/compiled";

export default function LifegoalItem({lifegoal}: {lifegoal: LifegoalType}) {

  return <div>
    <h2>{lifegoal.name}</h2>
    {lifegoal.projects?.map(project => <span key={project.id}>{project.title}</span>)}
    </div>
}
