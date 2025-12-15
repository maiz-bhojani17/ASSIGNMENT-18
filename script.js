// Addition Start
function add(){

    let arr1 = []
    let arr2 = []

    arr1[0] = document.getElementById("a1").value
    arr1[1] = document.getElementById("a2").value
    arr1[2] = document.getElementById("a3").value
    arr1[3] = document.getElementById("a4").value


    arr2[0] = document.getElementById("b1").value
    arr2[1] = document.getElementById("b2").value
    arr2[2] = document.getElementById("b3").value
    arr2[3] = document.getElementById("b4").value
    
    let result = []
    result[0] = Number(arr1[0]) + Number(arr2[0])
    result[1] = Number(arr1[1]) + Number(arr2[1])
    result[2] = Number(arr1[2]) + Number(arr2[2])
    result[3] = Number(arr1[3]) + Number(arr2[3])

    document.getElementById("r1").value = result[0]
    document.getElementById("r2").value = result[1]
    document.getElementById("r3").value = result[2]
    document.getElementById("r4").value = result[3]
}

// Subtraction Start
function sub(){

    let arr1 = []
    let arr2 = []

    arr1[0] = document.getElementById("a1").value
    arr1[1] = document.getElementById("a2").value
    arr1[2] = document.getElementById("a3").value
    arr1[3] = document.getElementById("a4").value


    arr2[0] = document.getElementById("b1").value
    arr2[1] = document.getElementById("b2").value
    arr2[2] = document.getElementById("b3").value
    arr2[3] = document.getElementById("b4").value
    
    let result = []
    result[0] = Number(arr1[0]) - Number(arr2[0])
    result[1] = Number(arr1[1]) - Number(arr2[1])
    result[2] = Number(arr1[2]) - Number(arr2[2])
    result[3] = Number(arr1[3]) - Number(arr2[3])

    document.getElementById("r1").value = result[0]
    document.getElementById("r2").value = result[1]
    document.getElementById("r3").value = result[2]
    document.getElementById("r4").value = result[3]
}
