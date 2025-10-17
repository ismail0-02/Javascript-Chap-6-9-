console.log("Hello World!")
console.log("<----------------Chap (6-9)-------------->")


//ques 1 //
//ans 1 //
document.writeln("<h1>Ans 1 </h1>Result:")

let x = 5

document.writeln("<br> The value of x is ",x,'<br><br>')


document.writeln("The value of ++x is ",++x)
document.writeln(" <br>Now the value of x is ",x,'<br><br>')

document.writeln(" <br> The value of x++ is ",x++)

document.writeln(" <br>Now the value of x is ",x,'<br><br>')


document.writeln(" <br> The value of --x is ",--x)
document.writeln(" <br>Now the value of x is ",x,'<br><br>')

document.writeln(" <br> The value of x-- is ",x--)

document.writeln(" <br>Now the value of x is ",x,'<br><br>')

//ques 2 //
//ans 2 //
document.writeln("<h1>Ans 2 </h1>")

let a = 2;
let b = 1;
let result = --a
document.writeln("The result of --a is : ",result)

console.log(result)
 a = 2;
 b = 1;
result = --a - --b 
console.log(result)
document.writeln("<br>The result of --a - --b is : ",result)
a = 2;
b = 1;
result = --a - --b + ++b;
console.log(result)
document.writeln("<br>The result of --a - --b + ++b is  : ",result)
a = 2;
b = 1;
result = --a - --b + ++b + b--;
console.log(result)
document.writeln(" <br>The result of --a - --b + ++b + b-- is  : ",result)

//ques 3 //
//ans 3 //
document.writeln("<h1>Ans 3 </h1>")
let userName = prompt("Enter Your Name")
alert("Hello" + ' '+ userName + ` ! `)
document.writeln(" <h2> Hello" + ' '+ userName + ` !  </h2>`)



//ques 5 //
//ans 5 //
document.writeln("<h1>Ans 5 </h1>")
document.writeln("<h1> Table: </h1>")
let table = prompt("Enter your number",5)
document.writeln(table," x ",1,' = ',table*1,'<br>')
document.writeln(table," x ",2,' = ',table*2,'<br>')
document.writeln(table," x ",3,' = ',table*3,'<br>')
document.writeln(table," x ",4,' = ',table*4,'<br>')
document.writeln(table," x ",5,' = ',table*5,'<br>')
document.writeln(table," x ",6,' = ',table*6,'<br>')
document.writeln(table," x ",7,' = ',table*7,'<br>')
document.writeln(table," x ",8,' = ',table*8,'<br>')
document.writeln(table," x ",9,' = ',table*9,'<br>')
document.writeln(table," x ",10,' = ',table*10,'<br>')


//ques 6 //
//ans 6 //
document.writeln("<h1>Ans 6 </h1>")
document.writeln("<h2>Table:</h2>")
//1
let sub1 =prompt("Enter first subject")
let totalMarks = 100
let marksObt1 =prompt("Enter number Of first subject")
 marksObt1 = Number.parseInt(marksObt1)
 console.log(typeof marksObt1)

let per1 = (marksObt1/totalMarks)*100
//2
let sub2 =prompt("Enter Second subject")
let marksObt2 =prompt("Enter number Of Second subject")
 marksObt2 = Number.parseInt(marksObt2)
let per2 = (marksObt2/totalMarks)*100

//3
let sub3 =prompt("Enter Third subject")
let marksObt3 =prompt("Enter number Of Third subject")
 marksObt3 = Number.parseInt(marksObt3)
let per3 = (marksObt3/totalMarks)*100
//total
 let totalMark = totalMarks + totalMarks + totalMarks 
 let marksObtained = marksObt1 + marksObt2 +marksObt3
 let Percantage = (per1+per2+per3)/3
document.writeln(
    `<table border=1>
     <tr><td>Subjects</td>
     <td>Total Marks</td>
     <td>Marks Obtained </td>
     <td>Percantage</td></tr>

     <tr><td>`,sub1,`</td>
     <td>`,totalMarks,`</td>
     <td>`,marksObt1,`</td>
     <td>`,per1,`%</td> </tr>
     
      <tr><td>`,sub2,`</td>
     <td>`,totalMarks,`</td>
     <td>`,marksObt2,`</td>
     <td>`,per2,`%</td> </tr>
       <tr><td>`,sub3,`</td>
     <td>`,totalMarks,`</td>
     <td>`,marksObt3,`</td>
     <td>`,per3,`%</td> </tr>

     <tr><td> </td>
      <td>`,totalMark,`</td>
      <td>`,marksObtained,`</td>
      <td>`,Percantage,`%</td> </tr>`)

