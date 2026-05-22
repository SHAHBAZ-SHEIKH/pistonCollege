
// var students = {
//     userName: "Shahbaz",
//     college:"Piston College",
//     course:"WEb Development",
//     STudentAge:22,

//     isEnrolled : false,
//     courseDay:["Monday","Tuesday","Wednesday","Thursday","Friday"],
//     isgreet:function(){
//         console.log("Hoole Greet")
//     }
// }


// students.course = "Graphic Design"

// students.isCourseCompeted = true

// console.log(students.isCourseCompeted)

// console.log(students.course)

// delete students.college 

// console.log(students)

// var bankDetails = {
//      banckName:"HBL",
//      bankOwner:"Ahmed",
//      accountNO:1233334,
//      isActive:true,
//     AccountTYpe:"Current Account",
// isACcount:{
//     accoutittle:"Ahmed"
// }
    
// }

// console.log(bankDetails.isACcount.accoutittle)


// var studentSData = [
//     {
//         id:1,
//         studenstName:"Shahabz",
//         class:2,
//         isACtive:true,
//         phoneNO:1234567890
//     },

//     {
//         id:2,
//         studenstName:"Hamza",
//         class:3,
//         isACtive:false,
//         phoneNO:3
//     },

//     {
//         id:2,
//         studenstName:"Hamza",
//         class:3,
//         isACtive:false,
//         phoneNO:3
//     },
//     {
//         id:2,
//         studenstName:"Hamza",
//         class:3,
//         isACtive:false,
//         phoneNO:3
//     },
//     {
//         id:2,
//         studenstName:"Hamza",
//         class:3,
//         isACtive:false,
//         phoneNO:3
//     },
//     {
//         id:2,
//         studenstName:"Hamza",
//         class:3,
//         isACtive:false,
//         phoneNO:3
//     },
//     {
//         id:2,
//         studenstName:"Hamza",
//         class:3,
//         isACtive:false,
//         phoneNO:3
//     },

// ]

// for(var i=0; i<studentSData.length; i++){
//     document.getElementById("card").innerHTML += "<li>" + studentSData[i].studenstName + "</li>"
// }

// console.log(studentSData[2].studenstName)


// var LaptopBrand = {

//     brandName:"HP",
//     model:"L540",

//     specification:{
//         storge:"256",
//         ram:"8gb",
//         generation:"i7",
//         screen:"15.6 inch"
//     },
//     wrannty:{
//         year:"1-year",
//         type:"Onsite"
//     }
// }

// console.log(LaptopBrand.specification.display)


// var bankDetails = {

//     name:"Alfalah",
//     balance:5000,

//     withDraw:function(amount){
//         if(amount > this.balance ){
//             console.log("Insufficient Balance")
//         }
//         else{
//             console.log("WihDraw:" + amount  + "Remaining Balance:" + (this.balance - amount))
//         }

//     },

//     depositAmount: function(amount){
//         console.log("Deposit Amount:" + amount + "Total Balance:" + (this.balance + amount))

//     }
// }

// var arrays = [12333,1233]
// arrays.push()

// bankDetails.withDraw(4000)

// var productDetails = [
//     {
//         id:1,
//         productName:"Tshirts",
//         category:"Clothing",
//         price:500,
//         isAvailable:true
//     },

//     {
//         id:2,
//         productName:"Jeans",
//         category:"Clothing",
//         price:1000,
//         isAvailable:false
//     },
//     {
//         id:2,
//         productName:"Jeans",
//         category:"Clothing",
//         price:1000,
//         isAvailable:false
//     },
//     {
//         id:2,
//         productName:"Jeans",
//         category:"Clothing",
//         price:1000,
//         isAvailable:false
//     },
//     {
//         id:2,
//         productName:"Jeans",
//         category:"Clothing",
//         price:1000,
//         isAvailable:false
//     },
//     {
//         id:2,
//         productName:"Jeans",
//         category:"Clothing",
//         price:1000,
//         isAvailable:false
//     }

    
// ]

// console.log(productDetails[1].category)

// for(var i=0; i<productDetails.length; i++){
//     console.log(productDetails[i].productName)
//     document.write("<li>" + productDetails[i].productName + "</li>")
//     document.write("<li>" + productDetails[i].price + "</li>")
// }


var cricketerData = [
    {
        PlayerName:"Babar Azam",
        playerImg:"https://www.geosuper.tv/assets/uploads/updates/2021-12-22/12454_8540168_updates.gif",
        playerDesc:"Babar is a World Class Batsman and the current captain of Pakistan Cricket Team. He is known for his elegant batting style and consistency in scoring runs across all formats of the game."
    },

    {
        PlayerName:"Micheal Clarke",
        playerImg:"https://i.guim.co.uk/img/static/sys-images/Sport/Pix/pictures/2013/6/7/1370591427627/Michael-Clarke-008.jpg?width=465&dpr=1&s=none&crop=none",
        playerDesc:"Michael Clarke is a former Australian cricketer who served as the captain of the Australian national team. He was known for his stylish batting and leadership skills, leading Australia to victory in the 2015 Cricket World Cup."
    },
    {
        PlayerName:"virat Kohli",
        playerImg:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG276J99WMZdlsHfn17ZukWcAHXgSATWaU_Q&s",
        playerDesc:"Virat Kohli is an Indian cricketer and former captain of the Indian national team. He is widely regarded as one of the best batsmen in the world, known for his aggressive batting style and consistency across all formats of the game."
    },
    {
        PlayerName:"Jacob bethell",
        playerImg:"https://static.toiimg.com/thumb/msid-129131904,imgsize-89030,width-400,resizemode-4/india-edges-england-in-high-scoring-thriller-to-reach-t20-world-cup-final.jpg",
        playerDesc:"Jacob Bethell is a young and promising cricketer who has shown great potential in the sport. He is known for his aggressive batting style and has been making waves in the cricketing world with his performances at the domestic level."
    }

]


var count = 0
//console.log(cricketerData[count].PlayerName)
// document.getElementById("title").innerHTML = cricketerData[count].PlayerName
// document.getElementById("desc").innerHTML = cricketerData[count].playerDesc
// document.getElementById("img").src = cricketerData[count].playerImg

function nextHandler(){
    //console.log("Next Button Clicked")
    if(count == cricketerData.length -1 ){
        count =0
        console.log("if condition is running")
        console.log(count)

        document.getElementById("title").innerHTML = cricketerData[count].PlayerName
        document.getElementById("desc").innerHTML = cricketerData[count].playerDesc
        document.getElementById("img").src = cricketerData[count].playerImg
        


    }
    else{
        count++
        console.log("else condition is running")
        console.log(count)
        document.getElementById("title").innerHTML = cricketerData[count].PlayerName
        document.getElementById("desc").innerHTML = cricketerData[count].playerDesc
        document.getElementById("img").src = cricketerData[count].playerImg
        
    }
}

function previousHandler(){
    if(count == 0){
        count = cricketerData.length -1  // 3
        console.log("if condition is running")
        console.log(count)
        document.getElementById("title").innerHTML = cricketerData[count].PlayerName
        document.getElementById("desc").innerHTML = cricketerData[count].playerDesc
        document.getElementById("img").src = cricketerData[count].playerImg
        
    }
    else{
        count--
        console.log("else condition is running")
        console.log(count)
        document.getElementById("title").innerHTML = cricketerData[count].PlayerName
        document.getElementById("desc").innerHTML = cricketerData[count].playerDesc
        document.getElementById("img").src = cricketerData[count].playerImg
    }

}

