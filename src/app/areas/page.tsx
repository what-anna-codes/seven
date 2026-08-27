"use client";
import { useQuery } from "@apollo/client/react/compiled";
import styled from "styled-components";
import { Formik, Form as FormikForm, Field } from "formik";
import { useMutation } from "@apollo/client/react/compiled";
import { CreateProjectDocument, CreateTaskDocument, CreateLifeGoalDocument, DeleteLifegoalDocument } from "@/generated/graphql";

import { COLOURS_DATA } from "@/utils/colours";
import { StyledHeader } from "./AreasPageStyles";
import { GetLifegoalsDocument } from "@/generated/graphql";
import { AreasPanel } from "./AreasPanel/AreasPanel";

// Styled components for the create-task form
const StyledContainer = styled.section`
  width: 100%;
  padding: 16px 24px;
  box-sizing: border-box;
  background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.02));
  border-radius: 12px;
  margin: 12px 0;
`;

const FormikFormStyled = styled(FormikForm)`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const FormRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.label`
  font-weight: 600;
  font-size: 0.95rem;
`;

const SmallHelper = styled.small`
  color: #666;
  font-size: 0.8rem;
`;

const StyledField = styled(Field)`
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid rgba(0,0,0,0.08);
  background: white;
  width: 100%;
  box-shadow: 0 1px 2px rgba(0,0,0,0.03);
`;

const ProjectsSelect = styled.select`
  margin-top: 6px;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid rgba(0,0,0,0.08);
  background: #fff;
`;

const AreaSelect = styled.select`
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid rgba(0,0,0,0.08);
  background: #fff;
`;

const SelectLabel = styled.div`
  margin-top: 8px;
  font-size: 0.85rem;
  color: #444;
`;

const Legend = styled.div`
  display:flex;
  gap:8px;
  flex-wrap:wrap;
  margin-top:8px;
`;

const LegendItem = styled.div`
  display:flex;
  align-items:center;
  gap:6px;
  font-size:0.85rem;
`;

const ColorDot = styled.span<{ $hex?: string }>`
  width:12px;
  height:12px;
  border-radius:50%;
  display:inline-block;
  background: ${p => p.$hex || '#ccc'};
`;

const SubmitButton = styled.button`
  background: linear-gradient(90deg,#ff7a59,#ffb86b);
  color: white;
  padding: 10px 14px;
  border-radius: 10px;
  border: none;
  font-weight: 700;
  cursor: pointer;
`;

const ProjectsDropdown = styled.div`
  margin-top:6px;
  border:1px solid rgba(0,0,0,0.06);
  border-radius:8px;
  background:white;
  max-height:200px;
  overflow:auto;
`;

const DropGroup = styled.div`
  padding:8px 10px;
  border-bottom:1px solid #f4f4f4;
`;

const DropGroupHeader = styled.div`
  font-weight:600;
  display:flex;
  gap:8px;
  align-items:center;
  margin-bottom:6px;
`;

const DropItem = styled.div`
  display:flex;
  gap:8px;
  align-items:center;
  padding:6px 4px;
  border-radius:6px;
  cursor:pointer;
  &:hover{ background: #fafafa }
`;

const DropTitle = styled.div`
  font-size:0.95rem;
`;

export default function AreasPage() {

  const { data: lifegoalsData } = useQuery(GetLifegoalsDocument, {
    variables: {
      userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || ""
    }
  });

  const [createProject] = useMutation(CreateProjectDocument);
  const [createLifeGoal] = useMutation(CreateLifeGoalDocument);
  const [createTask] = useMutation(CreateTaskDocument);
 const [deleteLifeGoal] = useMutation(DeleteLifegoalDocument)

  return (
    <div style={{
      width: '100vw', minHeight: '100vh', height: 'fit-content',
      display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "flex-start"
    }}> <AreasPanel   />
      <StyledHeader>
        {/* <h1><span style={{color: 'orangered'}}>seven</span> goals </h1> */}
        {/* <h3>fill your life with colours</h3> */}
        {/* <h1>do the <span style={{ color: 'orangered' }}>seven</span> things that matter</h1> */}
       <h1>czwartek, 27 sierpnia</h1>
      </StyledHeader>
      <StyledContainer>
        <Formik
          initialValues={{ taskName: "", projectName: "", existingProjectId: "", areaOfLife: "" }}
          onSubmit={async (values, actions) => {
            try {
              const taskName = values.taskName?.trim();
              if (!taskName) return actions.setSubmitting(false);

              // if an existing project selected
              if (values.existingProjectId) {
                await createTask({ variables: { data: { isCompleted: false, name: taskName, project: { connect: { id: values.existingProjectId } } } } });
                actions.resetForm();
                actions.setSubmitting(false);
                return;
              }

              // create or ensure project exists
              let projectId: string | null = null;

              // If user typed a new project name, create lifegoal (if requested) then project
              let lifegoalId: string | null = null;
              if (values.areaOfLife === "__create_new") {
                // pick an available colour
                const used = (lifegoalsData?.lifegoals || []).map((l: any) => l.colour);
                const avail = COLOURS_DATA.find(c => !used.includes(c.name)) || COLOURS_DATA[0];
                const resp = await createLifeGoal({ variables: { data: { name: values.projectName.slice(0, 30) || "New area", colour: avail.name, isActive: true } } });
                lifegoalId = resp?.data?.createLifegoal?.id || null;
              } else if (values.areaOfLife) {
                lifegoalId = values.areaOfLife;
              }

              const createProjData: any = { title: values.projectName };
              if (lifegoalId) createProjData.lifegoal = { connect: { id: lifegoalId } };

              const createProjResp = await createProject({ variables: { data: createProjData } });
              projectId = createProjResp?.data?.createProject?.id || null;

              if (projectId) {
                await createTask({ variables: { data: { isCompleted: false, name: taskName, project: { connect: { id: projectId } } } } });
              }

              actions.resetForm();
            } catch (err) {
              console.error(err);
            } finally {
              actions.setSubmitting(false);
            }
          }}
        >
          {({ values, setFieldValue }) => {
            const lifegoals = lifegoalsData?.lifegoals || [];
            const existingProjects = lifegoals.flatMap((lg: any) =>
              (lg.projects || []).map((p: any) => ({ ...p, lifegoal: { id: lg.id, name: lg.name, colour: lg.colour } }))
            );

            const matchingExisting = existingProjects.find((p: any) =>
              p.title.toLowerCase() === (values.projectName || "").toLowerCase()
            );

            const showAreaSelect = (values.projectName || "").length >= 3 && !matchingExisting;

            return (
              <FormikFormStyled>
                <FormRow>
                  <Label htmlFor="taskName">Task name</Label>
                  <StyledField name="taskName" id="taskName" placeholder="e.g. Read 20 pages" />
                </FormRow>

                <FormRow>
                  <Label>Related project</Label>
                  <SmallHelper>Choose an existing project or type a new project name</SmallHelper>
                  <StyledField
                    name="projectName"
                    id="projectName"
                    placeholder="Start typing to create or match an existing project"
                  />

                  <SelectLabel>Or pick existing</SelectLabel>
                  <ProjectsDropdown>
                    {lifegoals.map((lg: any) => (
                      <DropGroup key={lg.id}>
                        <DropGroupHeader><ColorDot $hex={COLOURS_DATA.find(c => c.name === lg.colour)?.hex || '#ccc'} />{lg.name}</DropGroupHeader>
                        {(lg.projects || []).map((p: any) => (
                          <DropItem key={p.id} onClick={() => { setFieldValue('existingProjectId', p.id); setFieldValue('projectName', p.title); }}>
                            <ColorDot $hex={COLOURS_DATA.find(c => c.name === lg.colour)?.hex || '#ccc'} />
                            <DropTitle>{p.title}</DropTitle>
                          </DropItem>
                        ))}
                      </DropGroup>
                    ))}
                  </ProjectsDropdown>

                  <Legend>
                    {lifegoals.map((lg: any) => {
                      const hex = COLOURS_DATA.find(c => c.name === lg.colour)?.hex || "#ccc";
                      return (
                        <LegendItem key={lg.id}><ColorDot $hex={hex} />{lg.name}</LegendItem>
                      );
                    })}
                  </Legend>
                </FormRow>

                {showAreaSelect && (
                  <FormRow>
                    <Label htmlFor="areaOfLife">Area of life</Label>
                    <SmallHelper>Assign the new project to an existing area, or create a new one</SmallHelper>
                    <AreaSelect
                      name="areaOfLife"
                      id="areaOfLife"
                      value={values.areaOfLife}
                      onChange={(e) => setFieldValue("areaOfLife", e.target.value)}
                    >
                      <option value="">-- choose area of life --</option>
                      {lifegoals.map((lg: any) => (
                        <option key={lg.id} value={lg.id}>{lg.name}</option>
                      ))}
                      {lifegoals.length < 7 && <option value="__create_new">+ Create new area of life</option>}
                    </AreaSelect>
                  </FormRow>
                )}

                <FormRow>
                  <SubmitButton type="submit">Create task</SubmitButton>
                </FormRow>
              </FormikFormStyled>
            );
          }}
        </Formik>
      </StyledContainer>
      
    </div >
  );
}
