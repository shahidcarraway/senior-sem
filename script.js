

let activeScenario = 1;
let currentBranch = "";
let currentStage = 0;

// ======================================
// THE MORAL MAZE — SCENARIO CONTENT
// ======================================

const scenarios = {

1: {
    title: "THE EARTHQUAKE DILEMMA",

    opening: "An earthquake has caused two nearby buildings to partially collapse. Your best friend is trapped inside one building. Five strangers are trapped inside another. Both groups need immediate help. You only have enough time to attempt one rescue. Who do you save?",

    openingChoices: [
        ["Save your best friend", "Choose someone you love."],
        ["Save the five strangers", "Choose to save the greater number."]
    ],

    branches: {

        A: {
            decisions: [

                {
                    title: "Decision 1 — The Rescue",
                    description: "You choose to save your best friend. You reach the building and begin moving debris to free them. However, you hear the five strangers screaming for help across the street. You realize you might have another opportunity to influence what happens. What do you do?",

                    choices: [
                        ["A. Stay with your best friend", "You continue removing debris. Eventually, your friend escapes safely. Unfortunately, the other building collapses before the five strangers can be rescued."],
                        ["B. Help the five temporarily", "You rush toward the other building. You manage to help two strangers escape, but the remaining three are still trapped. Your best friend is left waiting for help."],
                        ["C. Call emergency responders", "You contact emergency responders and explain both situations. You try to help both groups, but the situation is deteriorating. You don't know whether help will arrive in time."]
                    ]
                },

                {
                    title: "Decision 2 — Your Friend's Request",
                    description: 'During the rescue, your best friend looks at you and says: "I know you want to save me, but what about the other people? Please don\'t let them die because of me." You realize your friend is aware of the other five people. What do you do?',

                    choices: [
                        ["A. Stay with your friend", "You reassure your friend that their life matters just as much as anyone else's. You continue the rescue."],
                        ["B. Respect their wishes", "You struggle with their request, but you consider whether saving the five strangers should take priority."],
                        ["C. Look for another solution", "You attempt to find another rescue option, despite the limited time."]
                    ]
                },

                {
                    title: "Decision 3 — The Confrontation",
                    description: 'Your best friend survives the earthquake. However, the five strangers do not all make it. Months later, you attend a memorial. One of the relatives approaches you and asks: "Why did you choose your friend over everyone else?" How do you respond?',

                    choices: [
                        ["A. Defend your decision", "Explain that your friend was someone you loved and that you couldn't abandon them.", {
                            title: "LOYALTY ABOVE ALL",
                            description: "You stayed with your friend, prioritized their wishes, and defended your decision.\n\nYour friend survived, but the five strangers were lost.\n\nYou believe loyalty means standing beside the people you love, even when the consequences are difficult.\n\nREFLECTION: If saving someone you love means allowing five strangers to die, is that loyalty—or selfishness disguised as love?"
                        }],

                        ["B. Admit your regret", "Tell the relative that you still question whether you should have done something differently.", {
                            title: "THE WEIGHT OF REGRET",
                            description: "You eventually reconsidered your priorities and acknowledged the consequences.\n\nYour friend survived, but you cannot stop wondering whether you could have saved more people.\n\nREFLECTION: If you could go back knowing what you know now, would you make the same choice, or has the guilt already changed your answer?"
                        }],

                        ["C. Refuse to justify yourself", "Explain that you were forced into an impossible situation.", {
                            title: "NO PERFECT ANSWER",
                            description: "You attempted to find another solution rather than accepting that someone had to be abandoned.\n\nDespite your efforts, not everyone survived.\n\nYou refuse to call yourself a hero or a villain. You recognize that some situations offer no completely satisfying outcome.\n\nREFLECTION: If every possible choice ends with innocent people dying, what makes one decision more right than another?"
                        }]
                    ]
                }
            ]
        },

        B: {
            decisions: [

                {
                    title: "Decision 1 — The Rescue",
                    description: "You choose to save the five strangers. You reach the damaged building and begin helping them escape. However, you can still hear your best friend calling your name from across the street. You realize you might have another opportunity to influence what happens. What do you do?",

                    choices: [
                        ["A. Continue helping the five", "You focus on getting everyone out. Eventually, all five escape, but your best friend does not survive."],
                        ["B. Reach your best friend", "You rush toward your friend. You manage to reach them, but the five strangers are still in danger."],
                        ["C. Call emergency responders", "You contact emergency responders and explain both situations. You try to help both groups, but you cannot guarantee that everyone will survive."]
                    ]
                },

                {
                    title: "Decision 2 — The Survivors' Question",
                    description: 'The five strangers have been rescued. One of them approaches you and asks: "Did you know someone in the other building? You seemed desperate to look back." You explain that your best friend was trapped there. The survivor becomes quiet before asking: "Would you have saved us if you didn\'t have to choose?" How do you respond?',

                    choices: [
                        ["A. Make the same decision", "You explain that saving five lives was the most important thing you could do in that moment."],
                        ["B. Admit your loss", "You explain that you believe saving the five was defensible, but that doesn't make losing your friend any easier."],
                        ["C. Admit you don't know", "You admit that the situation was more complicated than you expected and that you still question your decision."]
                    ]
                },

                {
                    title: "Decision 3 — The Confrontation",
                    description: 'Months later, a relative of your best friend approaches you. They know you saved the five strangers, but they ask: "If you could go back and choose again, would you still leave your best friend behind?" How do you respond?',

                    choices: [
                        ["A. Yes. I'd choose the five again.", "You believe saving the greatest number of people was the right thing to do.", {
                            title: "THE GREATER GOOD",
                            description: "You saved the five strangers, defended your decision, and believe you would make the same choice again.\n\nYou recognize that five lives were saved, but you also recognize that your best friend's life was not less valuable.\n\nREFLECTION: If you saved five lives but lost the one person who mattered most to you, would you still call yourself a hero?"
                        }],

                        ["B. No. I'd save my friend.", "You acknowledge that you cannot imagine losing them again.", {
                            title: "THE PERSONAL COST",
                            description: "You saved the five strangers, but eventually admitted that you would choose your best friend if given another opportunity.\n\nYou struggle with the contradiction between what you believed was right and what your heart wanted.\n\nREFLECTION: When morality tells you one thing, and your heart tells you another, which one deserves to win?"
                        }],

                        ["C. I honestly don't know.", "You recognize that you cannot predict how you would respond if given another chance.", {
                            title: "THE UNANSWERED QUESTION",
                            description: "You saved the five strangers but cannot confidently say whether you would make the same decision again.\n\nYou realize that moral principles can guide decisions, but real situations involve emotions, uncertainty, and personal relationships.\n\nREFLECTION: Is it possible to make a truly objective moral decision when your own emotions are involved?"
                        }]
                    ]
                }
            ]
        }
    }
},

2: {
    title: "THE JUDGMENT DILEMMA",

    opening: "Two people are trapped inside a damaged vehicle following an accident. Both are conscious, but the vehicle is unstable. You believe you have time to help only one before the danger increases.\n\nYou discover that one person has never been convicted of a crime. The other has a criminal conviction and has served a prison sentence.\n\nYou know nothing about the details of the crime or either person's complete history. Neither appears to have a medical advantage over the other.\n\nWho do you save?",

    openingChoices: [
        ["Save the person with no criminal history", "Choose the person without a criminal conviction."],
        ["Save the person with the criminal conviction", "Choose the person with a criminal past."]
    ],

    branches: {

        A: {
            decisions: [

                {
                    title: "Decision 1 — The First Judgment",
                    description: "You approach the vehicle. Both people are asking for help.\n\nThe person with no criminal history tells you they have never been in trouble with the law. The other person admits they have a criminal record.\n\nYou begin wondering whether someone's past should influence who receives help. What do you do?",

                    choices: [
                        ["A. Prioritize the person with no criminal history", "You believe that the person who has never committed a crime should not lose their life when another person has a history of wrongdoing. You focus on rescuing them."],
                        ["B. Reconsider whether the criminal record matters", "You recognize that both people are in immediate danger. You question whether their past should influence your decision. You still choose the person with no criminal history, but you are less certain about your reasoning."],
                        ["C. Try to rescue both people", "You refuse to accept that someone's criminal history should determine their chance of survival. You attempt to free both people while waiting for emergency responders, but the vehicle continues deteriorating."]
                    ]
                },

                {
                    title: "Decision 2 — The Revelation",
                    description: "You successfully rescue the person with no criminal history. Unfortunately, the convicted person dies before they can be reached.\n\nDuring the investigation, you learn that the deceased person had previously been convicted of a serious violent crime.\n\nHowever, you also discover that they completed their sentence and had been participating in rehabilitation.\n\nYou begin questioning whether their past influenced your original decision more than you realized. What do you do?",

                    choices: [
                        ["A. Stand by your original decision", "You believe that the person's criminal history was relevant to how you evaluated the situation. You acknowledge that they had the right to receive help, but you do not regret prioritizing the other person."],
                        ["B. Admit that their criminal history influenced you unfairly", "You recognize that you knew almost nothing about their life beyond their conviction. You begin questioning whether you treated their past as a measure of their worth."],
                        ["C. Separate their crime from their right to survive", "You believe that people should be held accountable for their actions, but that punishment should not continue through someone's treatment during an emergency. You begin reconsidering the assumptions behind your choice."]
                    ]
                },

                {
                    title: "Decision 3 — The Family Confrontation",
                    description: 'Months later, a relative of the deceased person approaches you. They explain that their loved one had made serious mistakes but had spent years trying to rebuild their life. They ask: "Would you have made the same decision if you knew the person they had become?" How do you respond?',

                    choices: [
                        ["A. Defend your decision", "You explain that you had limited time and made the decision you believed was best. You refuse to let the family's criticism completely change your understanding of what happened.", {
                            title: "THE JUDGMENT REMAINS",
                            description: "You prioritized the person with no criminal history, defended your decision, and continued believing that their survival was the right outcome.\n\nYou recognize that the deceased person had served their sentence, but you still believe their past influenced your decision for a reason.\n\nREFLECTION: Does someone's criminal history justify treating them differently when another person's life is at stake?"
                        }],

                        ["B. Apologize to the family", "You acknowledge that your assumptions may have influenced your decision. You cannot bring their loved one back, but you express regret for allowing a criminal record to influence how you viewed their life.", {
                            title: "THE WEIGHT OF PREJUDICE",
                            description: "You initially prioritized the person with no criminal history but eventually recognized that your assumptions about the convicted person influenced your judgment.\n\nYou begin questioning whether you confused someone's past actions with their overall human worth.\n\nREFLECTION: Can someone truly move beyond their past if society continues judging them by it?"
                        }],

                        ["C. Admit that you still don't know", "You explain that you cannot confidently say whether you made the right decision. You recognize that the family has every right to grieve, even if you were trying to make a reasonable choice.", {
                            title: "THE UNCOMFORTABLE TRUTH",
                            description: "You saved the person with no criminal history but cannot confidently defend your decision.\n\nYou recognize that you had limited information and that neither person deserved to be treated as disposable.\n\nREFLECTION: Is making a decision with good intentions enough when the consequences permanently affect someone else's life?"
                        }]
                    ]
                }
            ]
        },

        B: {
            decisions: [

                {
                    title: "Decision 1 — Rejecting the Label",
                    description: "You approach the damaged vehicle and hear both people asking for help.\n\nWhen you discover that one person has a criminal conviction, you begin questioning whether that information should matter.\n\nYou remind yourself that a conviction describes something someone did in the past. It does not automatically describe who they are today. What do you do?",

                    choices: [
                        ["A. Prioritize the convicted person", "You believe that a criminal record should not make someone's life less valuable. You focus on rescuing them."],
                        ["B. Give both people equal consideration", "You recognize that neither person should receive priority simply because of their criminal history. You attempt to make your decision without using their past as the deciding factor."],
                        ["C. Try to rescue both people", "You refuse to accept that either person should be abandoned because of their background. You attempt to help both while waiting for emergency responders."]
                    ]
                },

                {
                    title: "Decision 2 — The Public Reaction",
                    description: "You successfully rescue the convicted person. Unfortunately, the other person dies before they can be reached.\n\nThe survivor's criminal history becomes public knowledge. People begin criticizing your decision. Some argue that you should have saved the person who had never committed a crime. Others defend your decision, arguing that a criminal conviction should not determine someone's right to emergency assistance. How do you respond?",

                    choices: [
                        ["A. Defend your decision publicly", "You explain that a person's past should not determine whether they deserve to live. You believe you made the fairest decision possible under the circumstances."],
                        ["B. Stay silent", "You refuse to turn the tragedy into a public argument. You recognize that the deceased person's family is grieving and that defending yourself will not bring their loved one back."],
                        ["C. Begin questioning your decision", "You understand why people disagree with you. You begin wondering whether your decision was based on fairness or whether you were trying to prove a point about rehabilitation and second chances."]
                    ]
                },

                {
                    title: "Decision 3 — The Survivor's Second Chance",
                    description: 'During recovery, the convicted person tells you that surviving the accident has changed how they view their life. They acknowledge their past actions and explain that they want to become a better person.\n\nHowever, you later discover that some people affected by their original crime still refuse to forgive them.\n\nThe survivor asks you: "Do you think I deserve another chance?" How do you respond?',

                    choices: [
                        ["A. Everyone deserves an opportunity to change", "You encourage them to continue taking responsibility and rebuilding their life. You believe a person's past should not permanently define their future.", {
                            title: "A SECOND CHANCE",
                            description: "You rescued the convicted person, defended your decision, and encouraged them to rebuild their life.\n\nYears later, they become involved in community rehabilitation efforts and work toward making positive changes.\n\nYou believe that people should not be permanently defined by their worst actions.\n\nREFLECTION: Should everyone receive a second chance, regardless of what they have done?"
                        }],

                        ["B. Forgiveness must be earned", "You explain that changing is important, but it does not erase the harm they caused. You encourage them to accept responsibility without expecting everyone to forgive them.", {
                            title: "ACCOUNTABILITY BEFORE FORGIVENESS",
                            description: "You saved the convicted person but recognize that their survival does not erase their past.\n\nYou encourage them to take responsibility rather than expecting automatic forgiveness.\n\nYou begin understanding that rehabilitation requires more than simply wanting to change.\n\nREFLECTION: Can someone deserve compassion without deserving forgiveness?"
                        }],

                        ["C. You cannot decide for others", "You explain that they deserve basic human dignity, but the people they harmed have their own experiences and feelings. You believe rehabilitation and forgiveness are not the same thing.", {
                            title: "THE LIMITS OF JUDGMENT",
                            description: "You saved the convicted person but refused to decide whether they were deserving of forgiveness.\n\nYou recognize that everyone involved has a different experience of the situation.\n\nYou believe that someone can retain their basic human rights while still being accountable for their actions.\n\nREFLECTION: Can society support rehabilitation while still respecting the pain of those affected by crime?"
                        }]
                    ]
                }
            ]
        }
    }
},

3: {
    title: "THE FIRE DILEMMA",

    opening: "A fire has broken out inside a building. Three adults are trapped on the second floor, while a baby is trapped in a room on the third floor.\n\nThe building is becoming increasingly dangerous. You believe you have time to attempt one rescue before conditions worsen.\n\nYou cannot guarantee that either rescue will succeed.\n\nWho do you save?",

    openingChoices: [
        ["Attempt to save the three adults", "Choose the greater number of people."],
        ["Attempt to save the baby", "Choose the most vulnerable person."]
    ],

    branches: {

        A: {
            decisions: [

                {
                    title: "Decision 1 — The First Choice",
                    description: "You hear three adults shouting for help from the second floor. Above them, you hear a baby crying.\n\nYou know that saving the adults could save three lives instead of one. However, the baby is completely dependent on someone else for survival. What do you do?",

                    choices: [
                        ["A. Prioritize the three adults", "You believe that saving three lives is the most reasonable decision. You move toward the second floor."],
                        ["B. Reconsider the baby's vulnerability", "You recognize that the baby cannot escape independently. You question whether vulnerability should outweigh the number of people involved. You still choose to help the adults, but you struggle with the decision."],
                        ["C. Attempt to reach both groups", "You refuse to accept that one group must be abandoned. You attempt to find a route that could allow you to help everyone, despite the increasing danger."]
                    ]
                },

                {
                    title: "Decision 2 — The Baby's Cries",
                    description: 'You successfully reach the three adults and begin helping them escape.\n\nAs you guide them toward safety, you hear the baby\'s cries becoming weaker.\n\nOne of the adults notices your hesitation and asks: "Is there someone else upstairs?"\n\nYou explain that a baby is trapped above them. What do you do?',

                    choices: [
                        ["A. Continue getting all three adults to safety", "You believe abandoning the adults halfway through the rescue could put all of you in danger. You lead them outside, where emergency responders take over."],
                        ["B. Attempt to reach the baby", "You decide to take another risk. You attempt to reach the baby while the remaining adults continue toward safety."],
                        ["C. Call emergency responders", "You communicate the baby's location and the remaining danger. You hope firefighters can reach the child while you help the adults."]
                    ]
                },

                {
                    title: "Decision 3 — The Family's Confrontation",
                    description: 'All three adults survive, but the baby does not.\n\nMonths later, the baby\'s parent approaches you and asks: "Why did you save three adults instead of my child?" They explain that their baby had an entire lifetime ahead of them. How do you respond?',

                    choices: [
                        ["A. Defend your decision", "You explain that three lives were at stake and that you believed saving the greatest number was the most reasonable choice.", {
                            title: "THE GREATER GOOD",
                            description: "You prioritized the three adults, completed their rescue, and defended your decision.\n\nAll three adults survive, but the baby does not.\n\nYou believe that saving the greatest number of lives was the most defensible choice, even though the emotional consequences remain difficult.\n\nREFLECTION: If saving the most lives means sacrificing the most vulnerable, are you choosing what is right—or simply what is easiest to justify?"
                        }],

                        ["B. Admit that you wish you had chosen differently", "You acknowledge that you still question whether you should have prioritized the baby. You explain that the outcome has affected how you think about the value of a single life.", {
                            title: "THE LIFE YOU COULDN'T SAVE",
                            description: "You initially chose the adults but later admitted that you wish you had prioritized the baby.\n\nYou begin questioning whether the baby's vulnerability should have influenced your original decision more heavily.\n\nYou realize that making a logical decision does not prevent you from regretting its consequences.\n\nREFLECTION: If the baby had a name, a family, and a future you could imagine, would you still have made the same choice?"
                        }],

                        ["C. Explain that every life mattered equally", "You tell the parent that you never believed their baby was less important. You explain that you were forced to make a decision under circumstances where someone would inevitably be left behind.", {
                            title: "NO ONE WAS DISPOSABLE",
                            description: "You attempted to consider everyone's survival rather than treating the decision as a simple numerical calculation.\n\nDespite your efforts, the baby dies.\n\nYou refuse to believe that one life mattered less than another, even though the outcome was unequal.\n\nREFLECTION: Can a decision be fair when the outcome is necessarily unfair to someone?"
                        }]
                    ]
                }
            ]
        },

        B: {
            decisions: [

                {
                    title: "Decision 1 — The First Choice",
                    description: "You hear the baby crying from the third floor.\n\nOn the second floor, three adults are shouting for help.\n\nYou recognize that saving the adults could mean saving three people. However, the baby cannot understand the danger or escape independently. What do you do?",

                    choices: [
                        ["A. Prioritize the baby", "You believe that the baby's vulnerability makes the situation different. You move toward the third floor."],
                        ["B. Consider the three adults' lives equally", "You question whether the baby's age should automatically make their life more important. You consider the possibility that saving three people may be the more defensible decision."],
                        ["C. Attempt to reach both groups", "You refuse to accept that only one rescue is possible without first exploring another option. You attempt to find a way to help everyone."]
                    ]
                },

                {
                    title: "Decision 2 — The Adults' Pleas",
                    description: 'You successfully reach the baby\'s room and manage to get the child out.\n\nAs you move toward safety, you hear the three adults calling for help.\n\nOne of them shouts: "Please! We have families too!"\n\nYou realize that the adults are also vulnerable and have people waiting for them outside. What do you do?',

                    choices: [
                        ["A. Continue protecting the baby", "You believe that carrying the baby to safety is your immediate responsibility. You make your way outside and hand the child to emergency responders."],
                        ["B. Attempt to return for the adults", "You decide to take another risk and try to reach the second floor."],
                        ["C. Ask emergency responders to prioritize the adults", "You explain their location and the danger they are facing. You hope emergency responders can reach them while you remain with the baby."]
                    ]
                },

                {
                    title: "Decision 3 — The Families' Confrontation",
                    description: 'The baby survives, but the three adults do not.\n\nTheir families eventually learn that you chose to save the baby.\n\nOne relative approaches you and asks: "What made that baby\'s life more important than the lives of three adults?" How do you respond?',

                    choices: [
                        ["A. Defend your decision", "You explain that the baby could not protect themselves and depended entirely on someone else. You believe that prioritizing the most vulnerable person was morally justified.", {
                            title: "PROTECTING THE VULNERABLE",
                            description: "You prioritized the baby, defended your decision, and believed that protecting someone who could not protect themselves was the right choice.\n\nThe baby survives, but the three adults die.\n\nYou believe that vulnerability can create a special responsibility to protect someone, even when more lives are at stake elsewhere.\n\nREFLECTION: Should the most vulnerable person receive priority, even when doing so means more people may die?"
                        }],

                        ["B. Admit that the numbers still bother you", "You explain that you are grateful the baby survived, but you cannot ignore that three adults lost their lives. You question whether you should have made a different decision.", {
                            title: "THE WEIGHT OF THREE LIVES",
                            description: "You saved the baby but eventually admitted that the loss of three adults makes you question your decision.\n\nYou are grateful that the child survived, but you cannot ignore the lives that were lost.\n\nYou begin questioning whether emotional attachment to vulnerable children influenced your judgment.\n\nREFLECTION: Does protecting one vulnerable life justify risking three others?"
                        }],

                        ["C. Explain that vulnerability influenced your decision", "You explain that you never believed the adults mattered less. You simply believed that the baby needed someone to intervene on their behalf.", {
                            title: "COMPASSION WITHOUT COMPARISON",
                            description: "You saved the baby but refused to claim that the adults were less deserving of survival.\n\nYou believe that the baby needed immediate protection, but you also recognize the value of the three lives that were lost.\n\nYou accept that compassion for one person should not require dismissing the suffering of others.\n\nREFLECTION: Can you prioritize someone without believing their life is more valuable than someone else's?"
                        }]
                    ]
                }
            ]
        }
    }
}
};


// ======================================
// GAME FUNCTIONS
// ======================================

function startGame(scenario) {
    activeScenario = scenario;
    currentBranch = "";
    currentStage = 0;

    document.getElementById("welcome").style.display = "none";
    document.getElementById("ending").style.display = "none";
    document.getElementById("game").style.display = "block";

    const story = scenarios[scenario];

    document.getElementById("question").innerText = story.title;
    document.getElementById("description").innerText = story.opening;

    renderChoices(story.openingChoices);
}

function renderChoices(choices) {
    const container = document.getElementById("choices");
    container.innerHTML = "";

    choices.forEach((choice, index) => {
        const option = document.createElement("div");
        option.className = "option";

        const heading = document.createElement("h2");
        heading.innerText = choice[0];

        const description = document.createElement("p");
        description.innerText = choice[1];

        option.appendChild(heading);
        option.appendChild(description);

        option.onclick = function() {
            makeChoice(index);
        };

        container.appendChild(option);
    });
}

function makeChoice(choiceIndex) {
    const story = scenarios[activeScenario];

    // First choice: choose a branch
    if (currentStage === 0) {
        currentBranch = choiceIndex === 0 ? "A" : "B";
        currentStage = 1;

        showDecision();
        return;
    }

    const branch = story.branches[currentBranch];
    const decision = branch.decisions[currentStage - 1];
    const selectedChoice = decision.choices[choiceIndex];

    // Decisions 1 and 2: display consequence, then advance
    if (currentStage < 3) {
        currentStage++;

        showDecision(selectedChoice[1]);
    }

    // Decision 3: show the selected ending
    else {
        const ending = selectedChoice[2];

        showEnding(ending.title, ending.description);
    }
}

function showDecision(previousOutcome = "") {
    const story = scenarios[activeScenario];
    const decision = story.branches[currentBranch]
        .decisions[currentStage - 1];

    document.getElementById("question").innerText =
        decision.title;

    document.getElementById("description").innerText =
        (previousOutcome ? previousOutcome + "\n\n" : "") +
        decision.description;

    const choices = decision.choices.map(choice => [
        choice[0],
        ""
    ]);

    renderChoices(choices);
}

function showEnding(title, description) {
    document.getElementById("game").style.display = "none";
    document.getElementById("ending").style.display = "block";

    document.getElementById("endingTitle").innerText = title;
    document.getElementById("endingDescription").innerText = description;

    // Record the visitor's final outcome for this scenario.
    if (typeof recordOutcomeVote === "function") {
        recordOutcomeVote(activeScenario, title);
    }
}

function restartGame() {
    document.getElementById("ending").style.display = "none";
    document.getElementById("game").style.display = "none";
    document.getElementById("welcome").style.display = "block";

    activeScenario = 1;
    currentBranch = "";
    currentStage = 0;
}
