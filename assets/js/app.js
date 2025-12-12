const cl = console.log;

let skills = ['HTML 5', 'CSS 3', 'Angular', 'JS', 'TS']

let result = '<ul class="list-group">'
for (let i = 0; i < skills.length; i++){
	result += `
	<li class="list-group-item">${skills[i]}</li>
	`
}
result +=`</ul>`
cl(result)
const skillscontainer = document.getElementById('skillscontainer')

skillscontainer.innerHTML = result

//2

let languages = ['JavaScript', 'Python', 'Java', 'C#', 'Go'];

let result1 = '<ul class="list-group">'
for (let i = 0; i < languages.length; i++){
	result1 += `
	<li class="list-group-item">${languages[i]}</li>
	`
}
result1 +=`</ul>`
cl(result1)
const skillscontainer2 = document.getElementById('skillscontainer2')

skillscontainer2.innerHTML = result1

// 3
let frameworks = ['Angular', 'React', 'Vue', 'Svelte', 'Next.js'];


let result2 = '<ul class="list-group">'
for (let i = 0; i < frameworks.length; i++){
	result2 += `
	<li class="list-group-item">${frameworks[i]}</li>
	`
}
result2 +=`</ul>`
cl(result2)
const skillscontainer3 = document.getElementById('skillscontainer3')

skillscontainer3.innerHTML = result2


// 4
let databases = ['MySQL', 'MongoDB', 'PostgreSQL', 'SQLite', 'Firebase'];

let result3 = '<ul class="list-group">'
for (let i = 0; i < databases.length; i++){
	result3 += `
	<li class="list-group-item">${databases[i]}</li>
	`
}
result3 +=`</ul>`
cl(result3)
const skillscontainer4 = document.getElementById('skillscontainer4')

skillscontainer4.innerHTML = result3

// 5
let cloudPlatforms = ['AWS', 'Azure', 'Google Cloud', 'DigitalOcean', 'Heroku'];

let result4 = '<ul class="list-group">'
for (let i = 0; i < cloudPlatforms.length; i++){
	result4 += `
	<li class="list-group-item">${cloudPlatforms[i]}</li>
	`
}
result4 +=`</ul>`
cl(result4)
const skillscontainer5 = document.getElementById('skillscontainer5')

skillscontainer5.innerHTML = result4

// 6
let devops = ['Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'Terraform'];

let result5 = '<ul class="list-group">'
for (let i = 0; i < devops.length; i++){
	result5 += `
	<li class="list-group-item">${devops[i]}</li>
	`
}
result5 +=`</ul>`
cl(result5)
const skillscontainer6 = document.getElementById('skillscontainer6')

skillscontainer6.innerHTML = result5

// 7
let mobileTech = ['Flutter', 'React Native', 'Ionic', 'Swift', 'Kotlin'];

let result6 = '<ul class="list-group">'
for (let i = 0; i < mobileTech.length; i++){
	result6 += `
	<li class="list-group-item">${mobileTech[i]}</li>
	`
}
result6 +=`</ul>`
cl(result6)
const skillscontainer7 = document.getElementById('skillscontainer7')

skillscontainer7.innerHTML = result6

// 8
let testingTools = ['Jasmine', 'Karma', 'Jest', 'Mocha', 'Cypress'];

let result7 = '<ul class="list-group">'
for (let i = 0; i < testingTools.length; i++){
	result7 += `
	<li class="list-group-item">${testingTools[i]}</li>
	`
}
result7 +=`</ul>`
cl(result7)
const skillscontainer8 = document.getElementById('skillscontainer8')

skillscontainer8.innerHTML = result7

// 9
let softSkills = ['Communication', 'Leadership', 'Problem Solving', 'Teamwork', 'Time Management'];

let result8 = '<ul class="list-group">'
for (let i = 0; i < softSkills.length; i++){
	result8 += `
	<li class="list-group-item">${softSkills[i]}</li>
	`
}
result8 +=`</ul>`
cl(result8)
const skillscontainer9 = document.getElementById('skillscontainer9')

skillscontainer9.innerHTML = result8

// 10
let browsers = ['Chrome', 'Firefox', 'Edge', 'Safari', 'Opera'];

let result9 = '<ul class="list-group">'
for (let i = 0; i < softSkills.length; i++){
	result9 += `
	<li class="list-group-item">${softSkills[i]}</li>
	`
}
result9 +=`</ul>`
cl(result9)
const skillscontainer10 = document.getElementById('skillscontainer10')

skillscontainer10.innerHTML = result9

// 11
let colors = ['Red', 'Blue', 'Green', 'Yellow', 'Black'];

let result10 = '<ul class="list-group">'
for (let i = 0; i < colors.length; i++){
	result10 += `
	<li class="list-group-item">${colors[i]}</li>
	`
}
result10 +=`</ul>`
cl(result10)
const skillscontainer11 = document.getElementById('skillscontainer11')

skillscontainer11.innerHTML = result10

// 12
let days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
let result11 = '<ul class="list-group">'
for (let i = 0; i < days.length; i++){
	result11 += `
	<li class="list-group-item">${days[i]}</li>
	`
}
result11 +=`</ul>`
cl(result11)
const skillscontainer12 = document.getElementById('skillscontainer12')

skillscontainer12.innerHTML = result11

// 13
let fruits = ['Apple', 'Banana', 'Mango', 'Orange', 'Grapes'];

let result12 = '<ul class="list-group">'
for (let i = 0; i < fruits.length; i++){
	result12 += `
	<li class="list-group-item">${fruits[i]}</li>
	`
}
result12 +=`</ul>`
cl(result12)
const skillscontainer13 = document.getElementById('skillscontainer13')

skillscontainer13.innerHTML = result12

// 14
let cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Pune'];

let result13 = '<ul class="list-group">'
for (let i = 0; i < cities.length; i++){
	result13 += `
	<li class="list-group-item">${cities[i]}</li>
	`
}
result13 +=`</ul>`
cl(result13)
const skillscontainer14 = document.getElementById('skillscontainer14')

skillscontainer14.innerHTML = result13

// 15
let countries = ['India', 'USA', 'UK', 'Canada', 'Australia'];

let result14 = '<ul class="list-group">'
for (let i = 0; i < countries.length; i++){
	result14 += `
	<li class="list-group-item">${countries[i]}</li>
	`
}
result14 +=`</ul>`
cl(result14)
const skillscontainer15 = document.getElementById('skillscontainer15')

skillscontainer15.innerHTML = result14

// 16
let cars = ['BMW', 'Audi', 'Mercedes', 'Tesla', 'Toyota'];

let result15 = '<ul class="list-group">'
for (let i = 0; i < cars.length; i++){
	result15 += `
	<li class="list-group-item">${cars[i]}</li>
	`
}
result15 +=`</ul>`
cl(result15)
const skillscontainer16= document.getElementById('skillscontainer16')

skillscontainer16.innerHTML = result15

// 17
let paymentModes = ['Cash', 'Credit Card', 'Debit Card', 'UPI', 'Net Banking'];

let result16 = '<ul class="list-group">'
for (let i = 0; i < paymentModes.length; i++){
	result16 += `
	<li class="list-group-item">${paymentModes[i]}</li>
	`
}
result16 +=`</ul>`
cl(result16)
const skillscontainer17= document.getElementById('skillscontainer17')

skillscontainer17.innerHTML = result16

// 18
let roles = ['Admin', 'User', 'Manager', 'HR', 'Developer'];

let result17 = '<ul class="list-group">'
for (let i = 0; i < roles.length; i++){
	result17 += `
	<li class="list-group-item">${roles[i]}</li>
	`
}
result17 +=`</ul>`
cl(result17)
const skillscontainer18= document.getElementById('skillscontainer18')

skillscontainer18.innerHTML = result17

// 19
let fileTypes = ['PDF', 'DOCX', 'XLSX', 'PNG', 'JPG'];

let result18 = '<ul class="list-group">'
for (let i = 0; i < fileTypes.length; i++){
	result18 += `
	<li class="list-group-item">${fileTypes[i]}</li>
	`
}
result18 +=`</ul>`
cl(result18)
const skillscontainer19= document.getElementById('skillscontainer19')

skillscontainer19.innerHTML = result18

// 20
let technologies = ['NodeJS', 'Express', 'GraphQL', 'Redis', 'RabbitMQ'];

let result19 = '<ul class="list-group">'
for (let i = 0; i < technologies.length; i++){
	result19 += `
	<li class="list-group-item">${technologies[i]}</li>
	`
}
result19 +=`</ul>`
cl(result19)
const skillscontainer20 = document.getElementById('skillscontainer20')

skillscontainer20.innerHTML = result19

// 21
let months = ['Jan', 'Feb', 'Mar', 'Apr', 'May'];

let result20 = '<ul class="list-group">'
for (let i = 0; i <months.length; i++){
	result20 += `
	<li class="list-group-item">${months[i]}</li>
	`
}
result20 +=`</ul>`
cl(result20)
const skillscontainer21 = document.getElementById('skillscontainer21')

skillscontainer21.innerHTML = result20

// 22
let statusList = ['Active', 'Inactive', 'Pending', 'Approved', 'Rejected'];

let result21 = '<ul class="list-group">'
for (let i = 0; i <statusList.length; i++){
	result21 += `
	<li class="list-group-item">${statusList[i]}</li>
	`
}
result21 +=`</ul>`
cl(result21)
const skillscontainer22 = document.getElementById('skillscontainer22')

skillscontainer22.innerHTML = result21

// 23
let todos = ['Buy milk', 'Pay bills', 'Finish project', 'Go to gym', 'Clean room'];

let result22 = '<ul class="list-group">'
for (let i = 0; i <todos.length; i++){
	result22 += `
	<li class="list-group-item">${todos[i]}</li>
	`
}
result22 +=`</ul>`
cl(result22)
const skillscontainer23 = document.getElementById('skillscontainer23')

skillscontainer23.innerHTML = result22

// 24
let courses = ['BCA', 'MCA', 'B.Tech', 'M.Tech', 'B.Sc IT'];

let result23 = '<ul class="list-group">'
for (let i = 0; i <courses.length; i++){
	result23 += `
	<li class="list-group-item">${courses[i]}</li>
	`
}
result23 +=`</ul>`
cl(result23)
const skillscontainer24 = document.getElementById('skillscontainer24')

skillscontainer24.innerHTML = result23

//25
let designations = ['Intern', 'Junior Developer', 'Senior Developer', 'Team Lead', 'Project Manager'];

let result24 = '<ul class="list-group">'
for (let i = 0; i <designations.length; i++){
	result24 += `
	<li class="list-group-item">${designations[i]}</li>
	`
}
result24+=`</ul>`
cl(result24)
const skillscontainer25 = document.getElementById('skillscontainer25')

skillscontainer25.innerHTML = result24


//...................List End....................//
//1


 let stdArr = [
  {
    fname: 'Jhon',
    lname: 'Doe',
    email: 'jhon@gmail.com',
    contact: 1234567890,
    stdId: '123'
  },
  {
    fname: 'May',
    lname: 'Doe',
    email: 'May@gmail.com',
    contact: 1234567890,
    stdId: '124'
  },
  {
    fname: 'June',
    lname: 'Doe',
    email: 'june@gmail.com',
    contact: 1234567890,
    stdId: '125'
  },
  {
    fname: 'July',
    lname: 'Doe',
    email: 'july@gmail.com',
    contact: 1234567890,
    stdId: '126'
  }
]

let resultstd = ''

for(let i = 0 ; i < stdArr.length; i ++){
	let obj = stdArr[i]
	
	resultstd += `
	<tr>
	<td>${i + 1}</td>
	<td>${obj.fname} ${obj.lname}</td>
	<td>${obj.email}</td>
	<td>${obj.contact}</td>
	<td>${obj.stdId}</td>
	<td>
	<!-- <button class= "btn btn-outline-primary btn-sm ">Edit</button> -->
	<i class="fa-regular fa-pen-to-square fa-2x btn btn-outline-primary " role = "button"></i>
	</td>
	<td>
	<!-- <button class= "btn btn-outline-danger btn-sm " role = "button">Remove</button> -->
	<i class="fa-solid fa-trash fa-2x btn btn-outline-danger"></i>
	</td>
	</tr>
	`
}

let  stdcontainer = document.getElementById('stdcontainer')

stdcontainer.innerHTML = resultstd

//2


	var planets = [
  { planetName: "Mercury", distanceFromSunKm: 57910000, diameterKm: 4879, hasRings: false, numberOfMoons: 0 },
  { planetName: "Venus", distanceFromSunKm: 108200000, diameterKm: 12104, hasRings: false, numberOfMoons: 0 },
  { planetName: "Earth", distanceFromSunKm: 149600000, diameterKm: 12742, hasRings: false, numberOfMoons: 1 },
  { planetName: "Mars", distanceFromSunKm: 227900000, diameterKm: 6779, hasRings: false, numberOfMoons: 2 },
  { planetName: "Jupiter", distanceFromSunKm: 778500000, diameterKm: 139820, hasRings: true, numberOfMoons: 79 }
];

let resultstd1 = ''

for(let i = 0 ; i < planets.length; i ++){
	let obj = planets[i]
	
	resultstd1 += `
	<tr>
	<td>${i + 1}</td>
	<td>${obj.planetName}</td>
	<td>${obj.distanceFromSunKm}</td>
	<td>${obj.diameterKm}</td>
	<td>${obj.hasRings}</td>
	<td>${obj.numberOfMoons}</td>

	`
}

let  stdcontainer1 = document.getElementById('stdcontainer1')

stdcontainer1.innerHTML = resultstd1

//3

var mountains = [
  { mountainName: "Everest", heightMeters: 8848, locationContinent: "Asia", firstAscentYear: 1953, isVolcano: false },
  { mountainName: "K2", heightMeters: 8611, locationContinent: "Asia", firstAscentYear: 1954, isVolcano: false },
  { mountainName: "Kangchenjunga", heightMeters: 8586, locationContinent: "Asia", firstAscentYear: 1955, isVolcano: false },
  { mountainName: "Matterhorn", heightMeters: 4478, locationContinent: "Europe", firstAscentYear: 1865, isVolcano: false },
  { mountainName: "Mount Fuji", heightMeters: 3776, locationContinent: "Asia", firstAscentYear: null, isVolcano: true }
];


let resultstd2 = ''

for(let i = 0 ; i < mountains.length; i ++){
	let obj = mountains[i]
	
	resultstd2 += `
	<tr>
	<td>${i + 1}</td>
	<td>${obj.mountainName}</td>
	<td>${obj.heightMeters}</td>
	<td>${obj.locationContinent}</td>
	<td>${obj.firstAscentYear}</td>
	<td>${obj.isVolcano}</td>

	`
}

let  stdcontainer2 = document.getElementById('stdcontainer2')

stdcontainer2.innerHTML = resultstd2

//4

var universities = [
  { uniName: "Harvard University", foundedYear: 1636, countryLocated: "USA", studentCount: 21000, worldRanking: 1 },
  { uniName: "University of Oxford", foundedYear: 1096, countryLocated: "UK", studentCount: 24000, worldRanking: 2 },
  { uniName: "Stanford University", foundedYear: 1885, countryLocated: "USA", studentCount: 17000, worldRanking: 3 },
  { uniName: "University of Cambridge", foundedYear: 1209, countryLocated: "UK", studentCount: 19000, worldRanking: 4 },
  { uniName: "MIT", foundedYear: 1861, countryLocated: "USA", studentCount: 11500, worldRanking: 5 }
];

let resultstd3 = ''

for(let i = 0 ; i < universities.length; i ++){
	let obj = universities[i]
	
	resultstd3 += `
	<tr>
	<td>${i + 1}</td>
	<td>${obj.uniName}</td>
	<td>${obj.foundedYear}</td>
	<td>${obj.countryLocated}</td>
	<td>${obj.studentCount}</td>
	<td>${obj.worldRanking}</td>

	`
}

let  stdcontainer3 = document.getElementById('stdcontainer3')

stdcontainer3.innerHTML = resultstd3

//5

var animals = [
  { species: "African Elephant", averageWeightKg: 6000, habitatType: "Savannah", lifespanYears: 70, endangeredStatus: "Vulnerable" },
  { species: "Bald Eagle", averageWeightKg: 6.3, habitatType: "Forests", lifespanYears: 20, endangeredStatus: "Least Concern" },
  { species: "Giant Panda", averageWeightKg: 100, habitatType: "Bamboo Forests", lifespanYears: 20, endangeredStatus: "Vulnerable" },
  { species: "Blue Whale", averageWeightKg: 150000, habitatType: "Ocean", lifespanYears: 90, endangeredStatus: "Endangered" },
  { species: "Komodo Dragon", averageWeightKg: 70, habitatType: "Tropical Islands", lifespanYears: 30, endangeredStatus: "Vulnerable" }
];

let resultstd4= ''

for(let i = 0 ; i < animals.length; i ++){
	let obj = animals[i]
	
	resultstd4 += `
	<tr>
	<td>${i + 1}</td>
	<td>${obj.species}</td>
	<td>${obj.averageWeightKg}</td>
	<td>${obj.habitatType}</td>
	<td>${obj.lifespanYears}</td>
	<td>${obj.endangeredStatus}</td>

	`
}

let  stdcontainer4 = document.getElementById('stdcontainer4')

stdcontainer4.innerHTML = resultstd4



















