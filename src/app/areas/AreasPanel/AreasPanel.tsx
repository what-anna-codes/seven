import { COLOURS_DATA } from "@/utils/colours"
import { LargeCreateButton, StyledArea, StyledAreasPanel } from "./AreasPanelStyles"
import { CreateAreaIcon } from "./CreateAreaIcon"
import { CreateLifeGoalDocument, CreateTaskDocument, DeleteLifegoalDocument, GetLifegoalsDocument, GetLifegoalsQuery } from "@/generated/graphql"
import { useMutation, useQuery } from "@apollo/client/react"
import { Area } from "./Area"
import { useEffect } from "react"


export const AreasPanel = () => {

// export const AreasPanel = ({ areas }: { areas: GetLifegoalsQuery['lifegoals'] }) => {
  const { data: lifegoalsData } = useQuery(GetLifegoalsDocument, {
    variables: {
      userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || ""
    }
  }); 
  const areas = lifegoalsData?.lifegoals
  useEffect(() => {
    console.log('lifegoals', lifegoalsData)
  })
  const [createLifeGoal] = useMutation(CreateLifeGoalDocument);
      const [createTask] = useMutation(CreateTaskDocument);
     const [deleteLifeGoal] = useMutation(DeleteLifegoalDocument)
const gridData = COLOURS_DATA.map(c => {
                const existingArea = areas?.find(a => a.colour === c.name)
                if (!existingArea) return ({hex: c.hex, colour: c.name, name: "", id: ""}) 
                return ({
                    ...existingArea,
                    hex: c.hex,
                    colour: c.name
                })
})

    return (
        <StyledAreasPanel>

            {gridData.map(({hex, name, id, colour, projects }) => 
                    <Area colour={colour} key={`new-area-${hex}`} projects={projects} hex={hex} id={id} name={name} />             
            )}
        </StyledAreasPanel>
    )
}