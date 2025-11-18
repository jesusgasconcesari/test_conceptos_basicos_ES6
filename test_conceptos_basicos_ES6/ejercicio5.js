//5.1

const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];

const legaleAges = ages.filter(age => age>18);

// console.log(legaleAges);


//5.2

const evenAges = ages.filter(age => age % 2 == 0);

// console.log(evenAges);



//5.3

const streamers = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'}, 
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

const lolStreamers = streamers.filter(streamers => 
    streamers.gameMorePlayed == 'League of Legends'
);

// console.log(lolStreamers);



//5.4

const containsUstreamers = streamers.filter(streamers => 
    streamers.name.includes('u')
);

// console.log(containsUstreamers);


//5.5


const updatedStreamers = streamers
    .filter(streamers =>
        streamers.gameMorePlayed.includes('Legends')
    )
    .map(streamer => {
        if (streamer.age > 35) {
        return { ...streamer, gameMorePlayed: streamer.gameMorePlayed.toUpperCase() };
        }
        return streamer;
    })

// console.log(updatedStreamers);


//5.6
const input = document.querySelector('input[data-function="toFilterStreamers"]');

input.addEventListener('input', () => {
    const searchStreamer = streamers.filter(streamer => 
        streamer.name.toLowerCase().includes(input.value.toLowerCase())
    );
    console.log(searchStreamer);
})
