"use client"
import Tasklist from "@/components/Tasklist";
// import { ApolloProvider } from "@apollo/client/react/index.js";
// import { client } from "./client";
import DateBar from "@/components/DateBar/DateBar";
import { DateTime } from "luxon";
import { useState } from "react";
import CreateTaskForm from "@/components/CreateTaskForm/CreateTaskForm";
import './DaysPage.css';
export default function Days() {

const [day, setDay] = useState<DateTime>(DateTime.now());

  return (
     <div>
      <main className="days-page">
      <div className="daylist">  
       <div className="datebox">
        {day.setLocale("pl").toLocaleString({ month: "numeric", day: "numeric" })}
      </div>
        {/* <Tasks /> */}
        
        
       <div className="taskbox">
                <div className="newtask">second task</div>
        <div className="newtask">task one</div>
                <div className="newtask">second task</div>
                <div className="newtask">second task</div>
                        <div className="newtask">nakarmic kotki</div>
                <div className="newtask">second task</div>
        {/* <Tasklist day={day} /> */}
        </div>
{/* <CreateTaskForm day={day} index={0} /> */}
</div>
      </main>
    </div>
    );
}
