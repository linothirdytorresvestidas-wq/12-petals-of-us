/* =========================================
   12 PETALS OF US
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   MEMORY DATA

   IMPORTANT:
   August = Month 1
   September = Month 2
   ...
   July = Month 12
========================================= */

const memories = {

    August: {
        title: "We Are Experimenting",
        text: `This was the time when you and I officially became a couple. We both agreed that if something happened between us within one week, we would end the “treaty.” 😂 It was our first month together—simple, innocent, and full of new experiences. We went to Katsu, CApS, Gaisano, and many other places. We were young, but we were having so much fun together.

Everything was new to us. We were still figuring each other out, learning what we liked and disliked, and discovering what it meant to actually be in a relationship.

In this month, we are experimenting.`
    },

    September: {
        title: "We Are Leveling Up",
        text: `This was the time when you and I started taking another step forward in our relationship. We helped each other with our homework, filmed things together at school, and slowly, our relationship became known to more people.

Almost every day, we would go home together. I would hatod you home, and we'd spend a little more time together before saying goodbye. We were becoming more comfortable with each other, and our bond was getting stronger.

Of course, we also started having frequent arguments. We were still learning how to understand each other, and sometimes, we didn't know how to properly handle our emotions. But even then, we were learning.

In this month, we are leveling up.`
    },

    October: {
        title: "We Are Growing",
        text: `This was the time when we started realizing that our monthsaries wouldn't always be happy and perfect days. Sometimes, they came with arguments, misunderstandings, and emotions that made the day feel more like a curse than something to celebrate.

It was probably one of the lowest points in our relationship. We argued a lot, became conflicted with each other, and even had promises that we failed to keep. There were moments when things felt heavy between us.

But despite everything, we still managed to go through the tides together. We didn't give up on each other, and somehow, we always found a way to stay together.

In this month, we are growing.`
    },

    November: {
        title: "We Are Hopeful",
        text: `This month was kind of better. We celebrated by eating at an unli-wings place, and honestly, it was sweet, dear, and everything in between.

Our arguments were still there, and things weren't suddenly perfect. But somehow, we could both feel that our relationship was slowly improving. We were learning from the things that happened before and trying to become better for each other.

There was still a lot to work on, but there was also something important that we still had—hope.

In this month, we are hopeful.`
    },

    December: {
        title: "We Are Persevering",
        text: `This was December. I still remember having my OJT during this time, and honestly, things between us were kind of low.

We were both busy, tired, and dealing with our own things. It wasn't the easiest time for us, but even when things became difficult, we still chose to push through together.

We didn't always know what we were doing, and we didn't always know how things would turn out. But we kept going anyway.

Maybe that's what perseverance really means—not having everything figured out, but continuing even when things aren't easy.

In this month, we are persevering.`
    },

    January: {
        title: "We Are Challenging",
        text: `January came, and we celebrated our monthsary at Coffee Wagon. I still remember making you that certain pubmat, and I remember how much you seemed to like it. Seeing you appreciate something I made specifically for you made me genuinely happy.

This month was filled with little moments that reminded me that relationships aren't always about grand gestures. Sometimes, it's the small things—the effort, the time, the little surprises, and the things we make for each other—that matter the most.

At the same time, we were still facing challenges. We were learning more about each other, and with that came new things we had to understand and overcome.

In this month, we are challenging.`
    },

    February: {
        title: "We Are Determined",
        text: `I remember that we celebrated our monthsary during Valentine's Day para ma-usa ra. ❤️

A lot happened during this month because it was also around the time of the RSPC training. We experienced a lot of conflicts and difficult moments, and honestly, this was probably one of the lowest points in our relationship.

There were times when it felt like everything was becoming too much. But even so, we still chose to make an effort—day by day, night by night—to stay beside each other.

And I think that's what makes us special.

Not because we never had problems, but because even when things became difficult, we still chose to try. We still chose each other.

In this month, we are determined.`
    },

    March: {
        title: "You Are Selfless, While I Am Selfish",
        text: `We didn't get to celebrate our monthsary together because we were far apart due to RSPC.

But even when we finally came home, you still chose to make an effort. You came to our house and brought me donuts and Chuckie, and honestly, those little things meant so much to me.

After that, I realized there were still loose ends that I needed to fix within myself. I kept making the same mistakes, and you were often the one taking the heat and getting hurt because of them.

And for that, I'm truly sorry.

I know I haven't always been the person you deserved me to be. There were times when I was selfish, times when I failed to understand you, and times when my actions hurt you more than I realized.

But seeing how you continued to give, understand, and make an effort made me realize just how selfless you could be.

In this month, you are selfless, while I am selfish.`
    },

    April: {
        title: "We Are LDR",
        text: `I don't remember everything that happened during this month, but one thing I definitely remember is watching Ready or Not 2 at Robinsons and eating Chowking afterward. 😂

We didn't get to see each other as much because it was school break, and we were often far apart. But even without seeing each other every day, we still found ways to spend time together.

We played ML, edited things together, played Roblox, and simply enjoyed each other's company—even from a distance.

Maybe that's what made this month special. We learned that being together doesn't always mean physically being beside each other.

In this month, we are LDR.`
    },

    May: {
        title: "We Are Playful",
        text: `This was the time when we had our medical at CMU. There were some pretty big problems with the medical, and we even had to come back the next day, which was really frustrating.

But despite that, we still managed to make the most out of our time together. We ate at McDonald's, went to Robinsons, and followed our usual routine—Daiso, Watsons, EO, and then playing games at Kids Corner. 😂

It was simple, but it was fun.

Sometimes, the best memories aren't the ones where everything goes perfectly. Sometimes, they're the random days where something goes wrong, but you still manage to laugh about it together.

In this month, we are playful.`
    },

    June: {
        title: "We Are Consistent",
        text: `This was another time when we were still far apart from each other. There were things that didn't go as planned, and a lot had happened before this point.

But despite everything, we still continued moving forward with our lives and tried to enjoy the remaining school break.

Looking back, I think this month showed something important about us.

Even after all the arguments, misunderstandings, distance, mistakes, and difficult moments, we still chose to choose each other every single day.

Not just once.

Not just when things were easy.

Every day.

In this month, we are consistent.`
    },

    July: {
        title: "It's Still You",
        text: `And here we are.

Twelve months.

Twelve petals.

Twelve chapters of our story.

We've had our happiest moments, our funniest memories, our biggest arguments, our mistakes, our distance, our challenges, and moments where we probably wondered how we would make it through.

But despite everything...

It's still you.

After all the things we've been through, you're still the person I want to make memories with. You're still the person I want to laugh with, annoy, support, grow with, and continue choosing.

I know we aren't perfect. I know we still have a lot to learn, and I know there will probably be more challenges waiting for us.

But if there's one thing these twelve months have taught me, it's that love isn't about having a perfect relationship.

It's about choosing each other, even when things aren't perfect.

And after everything...

It's still you.

I love you so much, Hilary. ❤️

Happy 1st Anniversary, my love.

Here's to our first twelve petals—and hopefully, to all the petals still waiting to bloom. 🌸💙`
    }

};


/* =========================================
   GET ELEMENTS
========================================= */

const openingScreen =
    document.getElementById("opening-screen");

const memoryScreen =
    document.getElementById("memory-screen");

const beginButton =
    document.getElementById("begin-button");

const memoryOverlay =
    document.getElementById("memory-overlay");

const closeMemory =
    document.getElementById("close-memory");

const closeMemoryButton =
    document.getElementById("close-memory-button");

const memoryMonth =
    document.getElementById("memory-month");

const memoryTitle =
    document.getElementById("memory-title");

const memoryText =
    document.getElementById("memory-text");

const progressFill =
    document.getElementById("progress-fill");

const progressCount =
    document.getElementById("progress-count");

const progressMessage =
    document.getElementById("progress-message");

const memoryFiles =
    document.querySelectorAll(".memory-file");


/* =========================================
   OPENED MEMORIES
========================================= */

let openedMemories =
    JSON.parse(
        localStorage.getItem(
            "openedMemories"
        )
    ) || [];


/* =========================================
   UPDATE PROGRESS
========================================= */

function updateProgress() {

    const total = 12;

    const opened =
        openedMemories.length;

    const percentage =
        (opened / total) * 100;


    progressFill.style.width =
        percentage + "%";


    progressCount.textContent =
        `${opened} / ${total}`;


    if (opened === 0) {

        progressMessage.textContent =
            "Our story is just beginning... 🌱";

    }

    else if (opened < 4) {

        progressMessage.textContent =
            "We're just getting started... 💙";

    }

    else if (opened < 7) {

        progressMessage.textContent =
            "Look how far we've come... 🌸";

    }

    else if (opened < 10) {

        progressMessage.textContent =
            "So many memories already... 🥹";

    }

    else if (opened < 12) {

        progressMessage.textContent =
            "We're almost through our first year... 💙";

    }

    else {

        progressMessage.textContent =
            "All 12 petals have bloomed. 🌸💙";

    }

}


/* =========================================
   BEGIN
========================================= */

beginButton.addEventListener(
    "click",
    function () {

        openingScreen.classList.add(
            "hidden"
        );

        setTimeout(
            function () {

                memoryScreen.classList.remove(
                    "hidden"
                );

            },
            400
        );

    }
);


/* =========================================
   OPEN MEMORY
========================================= */

function openMemory(month) {

    const memory =
        memories[month];


    if (!memory) {

        console.error(
            "Memory does not exist:",
            month
        );

        return;

    }


    /* Add to progress */

    if (
        !openedMemories.includes(month)
    ) {

        openedMemories.push(month);

        localStorage.setItem(
            "openedMemories",
            JSON.stringify(
                openedMemories
            )
        );

    }


    /* Put information into card */

    memoryMonth.textContent =
        month;

    memoryTitle.textContent =
        memory.title;

    memoryText.textContent =
        memory.text;


    /* Show card */

    memoryOverlay.classList.remove(
        "hidden"
    );

    document.body.style.overflow =
        "hidden";


    updateProgress();

}


/* =========================================
   CLOSE MEMORY
========================================= */

function closeMemoryWindow() {

    memoryOverlay.classList.add(
        "closing"
    );


    setTimeout(
        function () {

            memoryOverlay.classList.add(
                "hidden"
            );

            memoryOverlay.classList.remove(
                "closing"
            );

            document.body.style.overflow =
                "";

        },
        300
    );

}


/* =========================================
   FILE CLICK EVENTS
========================================= */

memoryFiles.forEach(
    function (file) {

        file.addEventListener(
            "click",
            function () {

                const month =
                    file.dataset.month;

                openMemory(month);

            }
        );

    }
);


/* =========================================
   CLOSE BUTTONS
========================================= */

closeMemory.addEventListener(
    "click",
    closeMemoryWindow
);

closeMemoryButton.addEventListener(
    "click",
    closeMemoryWindow
);


/* =========================================
   CLICK OUTSIDE CARD
========================================= */

memoryOverlay.addEventListener(
    "click",
    function (event) {

        if (
            event.target ===
            memoryOverlay
        ) {

            closeMemoryWindow();

        }

    }
);


/* =========================================
   ESCAPE KEY
========================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape"
        ) {

            closeMemoryWindow();

        }

    }
);


/* =========================================
   START
========================================= */

updateProgress();