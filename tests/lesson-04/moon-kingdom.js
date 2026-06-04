function createCharacters() {
    const characters = [
        {
            name: 'Luyen',
            level: 1,
            health: 70,
        },
        {
            name: "Lyn",
            level: 3,
            health: 90,
        },
        {
            name: "Julia",
            level: 10,
            health: 1050,
        }
    ];
    const charactersPowerUp = characters.map((cha) => {
        return {
            name: cha.name.toUpperCase(),
            level: cha.level * 2,
            health: cha.health * 3,
        };
    });
    console.log(charactersPowerUp);
    const possibleWinners = characters.filter((char) => char.health > 1000);
    console.log(possibleWinners);
}
createCharacters();

function printLeaderboard(players) {
    const sortedPlayers = players.sort((a, b) => b.score - a.score);
    const medals = ["🥇", "🥈", "🥉"];
    let result = "";
    for (let i = 0; i < sortedPlayers.length; i++) {
        const players = sortedPlayers[i];
        const medal = medals[i] || "";
        result += `${medal} ${i + 1}.${players.name} - ${players.score}\n`;
    }
    return result;
}
const player = [
    { name: "Mario", score: 1000 },
    { name: "Luigi", score: 900 },
    { name: "Peach", score: 850 },
    { name: "Yoshi", score: 800 },
    { name: "Phong", score: 500 },
]
console.log(printLeaderboard(player));
