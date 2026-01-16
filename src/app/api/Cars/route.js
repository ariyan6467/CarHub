const { connectCollection } = require("@/app/lib/dbConnection");


const cars = connectCollection("carCollection");

export async function POST(request){
    const data = await request.json();

    const insertCars = {
        ...data,
    }

    const result = await cars.insertOne(insertCars);

    return Response.json({
      status: 200,

      message: "car added successfully",
    });
}

export async function GET(request) {
  const result = await cars.find().toArray();
  return Response.json(result);
}