function generateTable(){
    var num = document.getElementById("number").value;
    var output = document.getElementById("output");

    output.innerHTML = "";

    if(num === ""){
        output.innerHTML = "<p>Please number enter karo</p>";
        return;
    }

for(var i = 1; i <= 10; i++){

    var result = num * i;

    output.innerHTML = output.innerHTML + 
    "<p>" + num + " x " + i + " = " + result + "</p>";

}

}