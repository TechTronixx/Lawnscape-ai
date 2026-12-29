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
| `worker/ask.ts` | Answers buying questions and checks the AI's wording |
| `worker/facts.ts` | The 17 facts the guide may use, with their sources |
| `worker/quota.ts` | Counts designs and questions per visitor and per day |
| `worker/request.ts` | Refuses calls from other websites and very large requests |
| `public/_headers` | Tells the browser what the page may load |
| `src/lib/costs.ts` | Works out the upfront costs |
| `src/components/sections/` | `DubaiGuide.tsx` (questions and costs) and `Brief.tsx` (the printable page) |
| `cloudflare.config.ts` | Cloudflare settings, including the limits |

## Why there is a server

Version 1 called the AI company straight from the browser, so its token was visible to every visitor. Now the browser only talks to our own Worker. The Worker reaches the AI through a Cloudflare connection called a binding, which needs no token at all.

## Free limits

Each day has its own counter, stored in a Durable Object (a small database that handles one request at a time, so two people can't take the last free design together). Visitors are counted by a hash of their IP address that changes every day. If the call to the AI fails, the design is given back. A refused photo or description still counts, so nobody can keep trying until something gets through.

People behind the same office or mobile network can share an IP address, so they may share the 2 free designs.

## How the buying guide avoids making things up

1. The AI gets all 17 facts with every question, and is told to use nothing else. The list is short, so there is no search step or database.
2. It must tag each statement with the fact it came from. An answer with no valid tag is thrown away, and the visitor sees "I don't have a checked source for that".
3. The server compares every number in the answer with the tagged facts and the question. If a number doesn't match, the visitor sees our own notes word for word instead.
4. Costs are never left to the AI. `src/lib/costs.ts` calculates them.

This catches made-up sources and numbers. It can't catch every wrong sentence, which is why each answer links to its source.

## Why the photo is shrunk

The model only accepts photos smaller than 512 x 512. Shrinking in the browser also keeps the Worker inside the free plan's limit of 10 ms of processing per request.
