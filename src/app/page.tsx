"use client"
import Tasklist from "@/components/Tasklist";
// import { ApolloProvider } from "@apollo/client/react/index.js";
// import { client } from "./client";
import DateBar from "@/components/DateBar/DateBar";
import { DateTime } from "luxon";
import { useState } from "react";
import CreateTaskForm from "@/components/CreateTaskForm/CreateTaskForm";

export default function Home() {

const [day, setDay] = useState<DateTime>(DateTime.now());

  return (
     <div>
      <main>
        <DateBar day={day} setDay={setDay} />
        {/* <Tasks /> */}
        <Tasklist day={day} />
<CreateTaskForm day={day} index={0} />
      </main>
    </div>
    );
}
