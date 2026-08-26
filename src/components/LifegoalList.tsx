"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@apollo/client/react/compiled";
import { DragDropProvider } from '@dnd-kit/react';
import { Form, Formik, Field } from "formik";
import { GetLifegoalsDocument } from "@/components/generated/graphql";

import LifegoalItem from "./LifegoalItem"

export default function LifegoalList() {
  const {data, loading, error, refetch} = useQuery(GetLifegoalsDocument, {
    fetchPolicy: 'cache-and-network',
    variables: {
      userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || ""
    }
  });
  if (!data) return null;
  return <div>
    {data.lifegoals.map(lifegoal => <LifegoalItem key={lifegoal.id} lifegoal={lifegoal}/>)}
    </div>
}