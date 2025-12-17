import { NextResponse } from "next/server";
import { groq } from "@/lib/groq";


export async function POST(req) {
  try {
    const { prompt } = await req.json();
    // console.log("prompt is :", prompt)

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    // console.log("Response send :", completion)

    return NextResponse.json({
      response: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error("Groq Error:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}

// import { NextResponse } from "next/server";
// import crypto from "crypto";

// // temporary in-memory store
// const chats = new Map();

// export async function POST(req) {
//   try {
//     const { prompt } = await req.json();

//     if (!prompt || !prompt.trim()) {
//       return NextResponse.json(
//         { error: "Prompt is required" },
//         { status: 400 }
//       );
//     }

//     const chatId = crypto.randomUUID();

//     chats.set(chatId, [
//       {
//         id: Date.now(),
//         role: "user",
//         content: prompt,
//       },
//     ]);

//     return NextResponse.json({ chatId });
//   } catch (error) {
//     console.error("Chat create error:", error);
//     return NextResponse.json(
//       { error: "Something went wrong" },
//       { status: 500 }
//     );
//   }
// }




// import { NextResponse } from "next/server";
// import { groq } from "@/lib/groq";


// export async function POST(req) {
//   try {
//     const { prompt } = await req.json();
//     // console.log("prompt is :", prompt)

//     if (!prompt) {
//       return NextResponse.json(
//         { error: "Prompt is required" },
//         { status: 400 }
//       );
//     }

//     const completion = await groq.chat.completions.create({
//       model: "llama-3.1-8b-instant",
//       messages: [
//         {
//           role: "user",
//           content: prompt,
//         },
//       ],
//     });

//     // console.log("Response send :", completion)

//     return NextResponse.json({
//       response: completion.choices[0].message.content,
//     });
//   } catch (error) {
//     console.error("Groq Error:", error);
//     return NextResponse.json(
//       { error: "Something went wrong" },
//       { status: 500 }
//     );
//   }
// }