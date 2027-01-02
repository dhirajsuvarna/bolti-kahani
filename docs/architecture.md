<!-- Made by tools/draw-architecture.mjs. Do not edit: it is written again at every commit. -->

# How the game is built

## The game

```mermaid
%%{init: {'theme': 'neutral'}}%%
flowchart TD
  subgraph device["Inside the browser, on the device"]
    page2(["index.html"])
    app["App and session<br/>runs the day, joins everything"]
    film["Her film<br/>replays her story"]
    reading["Reading rules<br/>match, then help"]
    saved["Saved progress<br/>and settings"]
    speech["Speech<br/>microphone, spoken help"]
    stage["Stage<br/>moves the scene"]
    stories["Story loader<br/>and language settings"]
    ui["Screens<br/>what she sees"]
    service_tinyAsr["TinyASR, on this device"]:::speech
    service_browserService["Built into the browser"]:::speech
    storyFiles["Story files<br/>Hindi, Kannada, mr"]
    art["Drawings<br/>characters and scenes"]
    storage[("Browser storage")]
  end
    outside["Online speech service<br/>her voice may go here"]:::outside
  app --> film
  app --> reading
  app --> saved
  app --> speech
  app --> stage
  app --> stories
  app --> ui
  film --> speech
  page2 --> app
  saved --> storage
  saved --> stories
  service_browserService --> outside
  speech --> service_browserService
  speech --> service_tinyAsr
  speech --> storage
  stage --> art
  stage --> stories
  stories --> art
  stories --> reading
  stories --> storyFiles
  ui --> app
  ui --> film
  ui --> speech
  ui --> stories
  classDef speech fill:#CECBF6,stroke:#534AB7,color:#26215C
  classDef outside fill:#F5C4B3,stroke:#993C1D,color:#4A1B0C
```

An arrow means "uses". Purple boxes are the speech services, which can be swapped. The orange box is where her voice may be sent while she reads.

## The pages for adults

They use the same parts as the game.

```mermaid
%%{init: {'theme': 'neutral'}}%%
flowchart TD
  subgraph device["Inside the browser, on the device"]
    page0(["check-kannada.html"])
    page1(["compare-speech.html"])
    compare["Speech comparison<br/>one recording, every service"]
    reading["Reading rules<br/>match, then help"]
    review["Kannada reader page<br/>checks the story text"]
    saved["Saved progress<br/>and settings"]
    speech["Speech<br/>microphone, spoken help"]
    stories["Story loader<br/>and language settings"]
    ui["Screens<br/>what she sees"]
    storage[("Browser storage")]
  end
  compare --> reading
  compare --> saved
  compare --> speech
  compare --> stories
  compare --> ui
  page0 --> review
  page1 --> compare
  review --> storage
  review --> stories
  review --> ui
  classDef speech fill:#CECBF6,stroke:#534AB7,color:#26215C
  classDef outside fill:#F5C4B3,stroke:#993C1D,color:#4A1B0C
```

## Where it runs

`CLAUDE.md` says which folder holds each part. The pages are plain files: there is no server of our own, no account and no database. GitHub checks every push to `main` and then publishes the files with GitHub Pages.
