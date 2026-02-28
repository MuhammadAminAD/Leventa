// level section
const levelCards = document.querySelector(".level .cards")

const opportunitiesData = [
    "Monthly Theme(video + PDF)",
    "Weekly Growth Challenges",
    "Digital Habit Tracker",
    "Private Community Access",
    "Audio Mindset Sessions",
    "Creator Bonus Content",
    "Monthly Live Session(Zoom on Replay)",
    "Member Recognition / Badge System",
    "Personal Coaching Drop or Q & A Clip",
    "Elite Badge",
]

const cardsData = [
    {
        cardName: "essence",
        level: 1,
        plans: [true, true, true, false, false, false, false, false, false, false,]
    },
    {
        cardName: "core",
        level: 2,
        plans: [true, true, true, true, false, false, false, false, false, false,]
    },
    {
        cardName: "rise",
        level: 3,
        plans: [true, true, true, true, true, true, true, true, false, false,]
    },
    {
        cardName: "elite",
        level: 4,
        plans: [true, true, true, true, true, true, true, true, true, true,]
    },
]

levelCards.innerHTML = cardsData.map((item) =>
    `
        <div class="card">
                    <div class="top">
                        <h3>${item.cardName}</h3>
                        <p>level ${item.level}</p>
                    </div>

                    <ul>
                       ${opportunitiesData.map((opportunit , idx) => 
                            `
                                <li><img src="${item.plans[idx] ? "./assets/svg/succes.svg" : "./assets/svg/fail.svg"}"/><span>${opportunit}</span></li>
                            `
                        ).join("")}
                    </ul>

                    <div class="bottom">
                        <h4>Coming soon...</h4>
                    </div>
                </div>
        `
).join("")