import { ColoursEnum, CreateLifeGoalDocument, DeleteLifegoalDocument, GetLifegoalsDocument } from "@/generated/graphql";
import { useMutation } from "@apollo/client/react";
import { StyledArea, LargeCreateButton } from "./AreasPanelStyles";
import { CreateAreaIcon } from "./CreateAreaIcon";
import { StyledCreateAreaInput } from "./AreaStyles";
import { Formik, Form } from "formik";

export const Area = ({ hex, colour, id, name }: { colour: ColoursEnum, hex: string, id: string, name: string }) => {
    const [createLifeGoal] = useMutation(CreateLifeGoalDocument);
    const [deleteLifeGoal] = useMutation(DeleteLifegoalDocument)

    if (!id || !name) {
        return (
            <StyledArea key={`new-area-${hex}`} $hex={hex}>
                <LargeCreateButton>
                    {/* <CreateAreaIcon /> */}
                  <Formik 
                  initialValues={{
                    name: "",
                    colour,              
                  }}
                  onSubmit={(values) => createLifeGoal({
                    variables: {data: {...values, isActive: true}},
                    refetchQueries: [{
                    query: GetLifegoalsDocument,
                    variables: {
                        userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || ""
                    }
                }, 'GetLifegoals']
                    })}>
                    <Form>

                    <StyledCreateAreaInput type='text' placeholder="create area" /> 
                    <button>submit</button>
                    </Form>
                  </Formik>
                </LargeCreateButton>

            </StyledArea>)

    }

    return (
        <StyledArea key={`new-area-${hex}`} $hex={hex}>

            {name}
            <button onClick={() => deleteLifeGoal({
                variables: { id },
                refetchQueries: [{
                    query: GetLifegoalsDocument,
                    variables: {
                        userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || ""
                    }
                }, 'GetLifegoals']
            })}>delete area</button>

        </StyledArea>)

}