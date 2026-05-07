"use client"
import Tasklist from "@/components/Tasklist";
import { ApolloProvider } from "@apollo/client/react/index.js";
import { client } from "./client";


export default function Home() {
  return (
     <ApolloProvider client={client}>
     <div>

      <main>
        <h1>Tasks</h1>
        <Tasklist />
      </main>

    </div>
    </ApolloProvider>
  );
}
