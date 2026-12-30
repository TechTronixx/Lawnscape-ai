# How it works

```
Browser                      Cloudflare Worker             Workers AI
pick photo
shrink to 510 px   ------->  check photo and text
                             check free limits
                             check what they show   --->   Gemma 4 26B
                             send photo and prompt  --->   FLUX.2 klein 4B
show in slider     <-------  pass the image back    <---   new image
```

## Main files

| File | What it does |
| --- | --- |
| `src/lib/redesign.ts` | Shrinks the photo, calls the server, turns the reply into an image |
| `src/views/Generator.tsx` | The upload, describe, wait and result screens |
| `worker/index.ts` | Entry point of the server, and the object that stores the counts |
| `worker/redesign.ts` | Checks the request, writes the prompt, calls the AI |
| `worker/screen.ts` | Lets only house photos and garden descriptions through |
| `src/lib/rent.ts` | Works out the rent limit and the notice date |
| `src/lib/reply.ts` | The fixed English and Arabic replies |
| `worker/message.ts` | Finds the rents and dates in a pasted message |
| `worker/ask.ts` | Answers rent questions and checks the AI's wording |
| `worker/facts.ts` | The 19 facts the answers may use, with their sources |
| `worker/quota.ts` | Counts designs and questions per visitor and per day |
| `worker/request.ts` | Refuses calls from other websites and very large requests |
| `public/_headers` | Tells the browser what the page may load |
| `src/components/sections/` | `RentCheck.tsx` (the form), `RentResult.tsx` (the result and reply) and `RentQuestions.tsx` |
| `cloudflare.config.ts` | Cloudflare settings, including the limits |

## Why there is a server

Version 1 called the AI company straight from the browser, so its token was visible to every visitor. Now the browser only talks to our own Worker. The Worker reaches the AI through a Cloudflare connection called a binding, which needs no token at all.

## Free limits

Each day has its own counter, stored in a Durable Object (a small database that handles one request at a time, so two people can't take the last free design together). Visitors are counted by a hash of their IP address that changes every day. If the call to the AI fails, the design is given back. A refused photo or description still counts, so nobody can keep trying until something gets through.

People behind the same office or mobile network can share an IP address, so they may share the 2 free designs.

## How the rent check works

1. The visitor pastes the landlord's message or types the details. If they paste it, the AI returns the rents and dates it found, and nothing else.
2. The server throws away any number that isn't written in the message, and any date that isn't real or is more than 2 years away. The visitor sees the filled form and can fix it.
3. `src/lib/rent.ts` compares the increase with the official limits. This runs in the browser and uses no AI.
4. The reply comes from fixed wording in `src/lib/reply.ts`, with the visitor's numbers filled in.

The message isn't stored, and nothing from it is written to the logs.

## How the answers avoid making things up

1. The AI gets all 19 facts with every question, and is told to use nothing else. The list is short, so there is no search step or database.
2. It must tag each statement with the fact it came from. An answer with no valid tag is thrown away, and the visitor sees "I don't have a checked source for that".
3. The server compares every number in the answer with the tagged facts and the question. If a number doesn't match, the visitor sees our own notes word for word instead.
4. The rent limit is never left to the AI. `src/lib/rent.ts` calculates it.

This catches made-up sources and numbers. It can't catch every wrong sentence, which is why each answer links to its source.

## Why the photo is shrunk

The model only accepts photos smaller than 512 x 512. Shrinking in the browser also keeps the Worker inside the free plan's limit of 10 ms of processing per request.
