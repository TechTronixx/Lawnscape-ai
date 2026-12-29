# How it works

```
Browser                      Cloudflare Worker             Workers AI
pick photo
shrink to 510 px   ------->  check photo and text
                             check free limits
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
| `worker/quota.ts` | Counts designs per visitor and per day |
| `cloudflare.config.ts` | Cloudflare settings, including the limits |

## Why there is a server

Version 1 called the AI company straight from the browser, so its token was visible to every visitor. Now the browser only talks to our own Worker. The Worker reaches the AI through a Cloudflare connection called a binding, which needs no token at all.

## Free limits

Each day has its own counter, stored in a Durable Object (a small database that handles one request at a time, so two people can't take the last free design together). Visitors are counted by a hash of their IP address that changes every day. If the AI fails, the design is given back.

People behind the same office or mobile network can share an IP address, so they may share the 2 free designs.

## Why the photo is shrunk

The model only accepts photos smaller than 512 x 512. Shrinking in the browser also keeps the Worker inside the free plan's limit of 10 ms of processing per request.
