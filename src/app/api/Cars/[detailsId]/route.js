// app/api/items/[id]/route.js
import { NextResponse } from "next/server";


import { connectCollection } from "@/app/lib/dbConnection";
import { ObjectId } from "mongodb";

const cars = connectCollection("carCollection");
export async function GET(request, { params }) {
  const { detailsId } = await params; // Extract _id 
  const filter = {_id:new ObjectId(detailsId)}
  const result = await cars.findOne(filter);
  return Response.json(result);
}