"use client"
import Tasklist from "@/components/Tasklist";
import { ApolloProvider } from "@apollo/client/react/index.js";
import { client } from "./client";
import DateBar from "@/components/DateBar/DateBar";
import { DateTime } from "luxon";
import { useState } from "react";

export default function Home() {
const [day, setDay] = useState<DateTime>(DateTime.now());

  return (
     <ApolloProvider client={client}>
     <div>
      <main>
        <DateBar day={day} setDay={setDay} />
        <h1>Zadania</h1>
        <Tasklist day={day} />
      </main>
    </div>
    </ApolloProvider>
  );
}
