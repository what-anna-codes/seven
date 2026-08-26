import { RAINBOW } from "@/utils/colours";
import { StyledProjectSlot } from "./ProjectSlotStyled";
import { MdDraw } from "react-icons/md";
import { BsFillInboxesFill } from "react-icons/bs";
import { BsBoomboxFill } from "react-icons/bs";
import { RiPokerDiamondsFill } from "react-icons/ri";
import { BsRainbow } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";
import { FaUserFriends } from "react-icons/fa";
import { BiSolidCat } from "react-icons/bi";
import { FaMotorcycle } from "react-icons/fa6";
import { TbRoadSign } from "react-icons/tb";
import { RiMentalHealthFill } from "react-icons/ri";
import { MdWork } from "react-icons/md";
import { FaToriiGate } from "react-icons/fa6";
import { MdSdStorage } from "react-icons/md";
import { MdDryCleaning } from "react-icons/md";
import { TbFileStarFilled } from "react-icons/tb";
import { AiOutlineFileSearch } from "react-icons/ai";
import { FaBookOpenReader } from "react-icons/fa6";

export const ProjectIcon = ({title}:{title: string}) => {
  if (title === 'art journal') return <MdDraw />;
  if (title === 'boxtopia') return <BsFillInboxesFill />;
  if (title === 'podcast') return <BsBoomboxFill />;
  if (title === 'seven') return <BsRainbow />;
  if (title === 'portfolio') return <CgWebsite />;
  if (title === 'humans') return <FaUserFriends />;
  if (title === 'cats') return <BiSolidCat />;
  if (title === 'jazda') return <FaMotorcycle />;
  if (title === 'teoria') return <TbRoadSign />;
  if (title === 'nyanya') return <RiMentalHealthFill />;
  if (title === 'jobsearch') return <AiOutlineFileSearch />;
  if (title === 'speak japanese') return <FaToriiGate />;
  if (title === 'wirtualia') return <MdSdStorage />;
  if (title === 'porządek w rzeczach') return <MdDryCleaning />;
  if (title === 'ogarnianko') return <TbFileStarFilled />;
  if (title === 'Book Of The Month') return <FaBookOpenReader />
  return <RiPokerDiamondsFill />
}

export default function ProjectSlot({ isShowingLabels, onClick, data, id, colour }: any) {
  const tasks = data?.tasks || {};
  const count = tasks?.length || 0;
const completedCount = tasks?.length && tasks?.filter(task => task?.isCompleted || task?.completedOn).length
const label = tasks.length === 0 ? '0' : `${completedCount} / ${count}`;
console.log('data', data)
  return (
    <StyledProjectSlot
      onClick={onClick}
      style={{
        // boxShadow: "rgba(17, 12, 46, 0.15) 0px 48px 100px 0px",
        color: "#fff", backgroundColor: RAINBOW.find(col => col.name === colour)?.hex }}>

        {tasks.length >= 0 && <span style={{
        display: "flex", height: "100%", fontSize: isShowingLabels ? '1.4rem' : '2.5rem', fontWeight: 800, alignItems: "center",
         justifyContent: "center"}}>{isShowingLabels ? label : <ProjectIcon title={data?.title} />}</span>}
      {<button>add</button>}
    </StyledProjectSlot>
  );
}
