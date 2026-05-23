const movies =
[
  {
    "title": "Breaking Bad",
    "year": 2008,
    "genre": "Crime",
    "rating": 9.5,
    "seasons": 5,
    "duration": 47,
    "finished": true,
    "actors": ["Bryan Cranston", "Aaron Paul"],
    "country": "USA"
  },
  {
    "title": "Game of Thrones",
    "year": 2011,
    "genre": "Fantasy",
    "rating": 9.2,
    "seasons": 8,
    "duration": 57,
    "finished": true,
    "actors": ["Emilia Clarke", "Kit Harington"],
    "country": "USA"
  },
  {
    "title": "Chernobyl",
    "year": 2019,
    "genre": "Drama",
    "rating": 9.4,
    "seasons": 1,
    "duration": 60,
    "finished": true,
    "actors": ["Jared Harris", "Stellan Skarsgård"],
    "country": "UK"
  },
  {
    "title": "Sherlock",
    "year": 2010,
    "genre": "Mystery",
    "rating": 9.1,
    "seasons": 4,
    "duration": 90,
    "finished": true,
    "actors": ["Benedict Cumberbatch", "Martin Freeman"],
    "country": "UK"
  },
  {
    "title": "The Boys",
    "year": 2019,
    "genre": "Action",
    "rating": 8.7,
    "seasons": 5,
    "duration": 60,
    "finished": true,
    "actors": ["Karl Urban", "Jack Quaid"],
    "country": "USA"
  },
  {
    "title": "Stranger Things",
    "year": 2016,
    "genre": "Sci-Fi",
    "rating": 8.7,
    "seasons": 5,
    "duration": 51,
    "finished": false,
    "actors": ["Millie Bobby Brown", "Winona Ryder"],
    "country": "USA"
  },
  {
    "title": "The Office",
    "year": 2005,
    "genre": "Comedy",
    "rating": 9.0,
    "seasons": 9,
    "duration": 22,
    "finished": true,
    "actors": ["Steve Carell", "John Krasinski"],
    "country": "USA"
  },
  {
    "title": "Dark",
    "year": 2017,
    "genre": "Thriller",
    "rating": 8.7,
    "seasons": 3,
    "duration": 60,
    "finished": true,
    "actors": ["Louis Hofmann", "Maja Schöne"],
    "country": "Germany"
  },
  {
    "title": "Succession",
    "year": 2018,
    "genre": "Drama",
    "rating": 8.9,
    "seasons": 4,
    "duration": 60,
    "finished": true,
    "actors": ["Brian Cox", "Jeremy Strong"],
    "country": "USA"
  },
  {
    "title": "Arcane",
    "year": 2021,
    "genre": "Animation",
    "rating": 9.0,
    "seasons": 2,
    "duration": 40,
    "finished": true,
    "actors": ["Hailee Steinfeld", "Ella Purnell"],
    "country": "USA"
  }
]

console.log(
    movies.map((element, index) => {
        return element.title + " -rating: " + element.rating;
    })
)

const array = movies.map(element => {
    return element.title + " (" + element.year + " ) - " + element.seasons + " seasons ";
}
)
console.log(array)


const finished = movies.filter(element => {
    return element.finished === false;
})
console.log(finished)



console.log(
    movies.some(element => element.rating > 9)
)


console.log(
    movies.filter(element => element.seasons > 5)
)

console.log(
    movies.some(element => element.year > 2000)
)

console.log(
    movies.reduce((prev, curr) => prev + curr.rating, 0)
    / movies.length
)

console.log(
    movies.slice().sort((a, b) => b.rating - a.rating)
)

