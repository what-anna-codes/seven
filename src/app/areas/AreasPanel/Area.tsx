import { ColoursEnum, CreateLifeGoalDocument, CreateProjectDocument, DeleteLifegoalDocument, GetLifegoalsDocument } from "@/generated/graphql";
import { useMutation } from "@apollo/client/react";
import { StyledArea, LargeCreateButton } from "./AreasPanelStyles";
import { CreateAreaIcon } from "./CreateAreaIcon";
import { ProjectArea, StyledCreateAreaInput, StyledCreateAreaInputCnt, StyledSpan, SubmittoButton } from "./AreaStyles";
import { Formik, Form } from "formik";
import { useRef } from "react";

export const Area = ({ hex, colour, id, name, projects }: { projects: any[], colour: ColoursEnum, hex: string, id: string, name: string }) => {
    const [createLifeGoal] = useMutation(CreateLifeGoalDocument);
    const [deleteLifeGoal] = useMutation(DeleteLifegoalDocument)
  const [createProject] = useMutation(CreateProjectDocument);
  const createProjectRef = useRef<any>(null)
    if (!id || !name) {
        return (
            <StyledArea key={`new-area-${hex}`} $hex={hex}>
                <LargeCreateButton>
                    {/* <CreateAreaIcon /> */}
                  <Formik 
                  initialValues={{
                    name: "",
                    colour: colour ?? 'orange', 
                                 
                  }}
          
                //   onSubmit={(values) => console.log(values)}
                    onSubmit={(values) => createLifeGoal({
                    variables: {data: {...values, isActive: true,   googleUser: {connect: {email: process.env.NEXT_PUBLIC_DEFAULT_EMAIL}},}},
                    refetchQueries: [{
                    query: GetLifegoalsDocument,
                    variables: {
                        
                        userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || ""
                    }
                }, 'GetLifegoals']
                    })}
                    >
                    {({values, setFieldValue, handleSubmit, handleChange}) => <Form style={{height: '100%', justifyContent: 'center', alignItems: "center", display: 'flex', flexDirection: 'column'}} onSubmit={handleSubmit}>

                    <StyledCreateAreaInputCnt onInput={(e) => setFieldValue('name', e.currentTarget.innerText)}
                    //   dangerouslySetInnerHTML={{ __html: values.name }}
                    contentEditable='true'/>
                        {/* {values.name} */}
                        {/* <StyledCreateAreaInput name='name' onChange={handleChange} value={values.name} placeholder="add goal" /> */}
                        {/* </StyledCreateAreaInputCnt>  */}
                    <SubmittoButton>submit</SubmittoButton>
                    </Form>}
                  </Formik>
                </LargeCreateButton>

            </StyledArea>)

    }

    return (
        <div>

        <StyledArea key={`new-area-${hex}`} $hex={hex}>

           <StyledSpan>{name}
            </StyledSpan> 
            {projects.length < 3 && <button onClick={() => createProject({variables: {
                data: {
                    title: 'przepiśnik',
                    lifegoal: {connect: { id }}
                }
            }, 
            refetchQueries: [{
                    query: GetLifegoalsDocument,
                    variables: {
                        userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || ""
                    }
                }, 'GetLifegoals']})}>create project</button>
}
            <SubmittoButton onClick={() => deleteLifeGoal({
                variables: { id },
                refetchQueries: [{
                    query: GetLifegoalsDocument,
                    variables: {
                        userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || ""
                    }
                }, 'GetLifegoals']
            })}>delete area</SubmittoButton>

        </StyledArea>       
{projects.length < 3 && <Formik 
                  initialValues={{
                    title: "",
                  }}
                    onSubmit={(values, actions) => createProject({variables: {
                data: {
                    title: values.title,
                    lifegoal: {connect: { id }}
                }
            }, 
            onCompleted: () => { 
                actions.resetForm();
                createProjectRef.current.innerText = "";
            },
            refetchQueries: [{
                    query: GetLifegoalsDocument,
                    variables: {
                        userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || ""
                    }
                }, 'GetLifegoals']})}
                                 
                  
          >
        {({setFieldValue, handleSubmit }) => <Form onSubmit={handleSubmit}>
      <ProjectArea key={`new-project-blank`} contentEditable='true' $hex={hex}
    ref={createProjectRef}
      onInput={(e) => setFieldValue('title', e.currentTarget.innerText)} >
          
     

</ProjectArea>
<SubmittoButton>create project</SubmittoButton>            </Form>}    

</Formik>}
<div style={{display: "flex", flexDirection: 'column'}}>

        {projects.map(p => <ProjectArea key={`new-project-${p.id}`} $hex={hex}>{p.title}</ProjectArea>)}
</div>
        
        </div>
)

}