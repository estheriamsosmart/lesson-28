var a=prompt("Enter the number:");
var b = prompt("Enter the number:");
var c = Number(a)+Number(b);//string to number
document.write(c+"<br>");
var nu =89
document.write("String format:",String(nu)+"<br>")//number to string

try
{
var m=123;
document.write(m)
}
catch(err)
{
    document.write(err.message)
}
document.write("<br>"+"arrow function example :"+"<br>")
mul=(i,j,l)=>(i*j*l)
document.write(mul(5,2,3))